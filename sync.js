// The public Oxford deck is identical on every device. Only changed cards travel.
const cloud = (() => {
  const { url, publishableKey } = sproutConfig;
  const client =
    url && publishableKey
      ? supabase.createClient(url, publishableKey, {
          auth: {
            flowType: "pkce",
            storageKey: "sprout-ielts-auth",
            detectSessionInUrl: true,
          },
        })
      : null;
  const defaults = () => ({ cards: [], logs: [], goal: 10, limit: 5 });
  const base = oxford.map(
    ([topic, word, type, meaning, ipa, definition, image]) => ({
      topic,
      word,
      type,
      meaning,
      ipa,
      definition,
      image,
    }),
  );
  function pack(data) {
    const changes = [];
    data.cards.forEach((c, i) => {
      if (!base[i] || Object.keys(c).some((k) => c[k] !== base[i][k]))
        changes.push([i, c]);
    });
    const { logs, goal, limit, level, minutes, dark, time, model } = data;
    return {
      format: 1,
      changes,
      logs,
      goal,
      limit,
      level,
      minutes,
      dark,
      time,
      model,
    };
  }
  function unpack(data) {
    if (
      data?.format !== 1 ||
      !Array.isArray(data.logs) ||
      !Array.isArray(data.changes)
    )
      throw Error("format");
    const { logs, goal, limit, level, minutes, dark, time, model } = data;
    const cards = base.map((c) => ({ ...c }));
    for (const [i, c] of data.changes) {
      if (
        !Number.isInteger(i) ||
        i < 0 ||
        i > cards.length ||
        typeof c.word !== "string" ||
        typeof c.meaning !== "string"
      )
        throw Error("card");
      cards[i] = c;
    }
    return {
      cards,
      logs,
      goal,
      limit,
      level,
      minutes,
      dark,
      time,
      model,
      oxfordVersion: 1,
    };
  }
  let user = null,
    revision = 0,
    dirty = false,
    busy = false,
    ready = false,
    version = 0,
    status = "",
    timer,
    screen = 0,
    blocked = false;
  const cache = () => "sprout.pending." + user.id;
  const table = () => client.from("sprout_progress");
  const read = () =>
    table().select("revision,progress").eq("user_id", user.id).maybeSingle();
  function label(text) {
    status = text;
    document
      .querySelectorAll(".sync-label")
      .forEach((x) => (x.textContent = text));
  }
  function panel() {
    if (!client)
      return "<section><h2>Tiến độ trên thiết bị</h2><p>Đăng nhập Google chưa được kích hoạt. Hãy tải bản sao JSON để chuyển tiến độ sang thiết bị khác.</p></section>";
    if (!user)
      return (
        "<section><h2>Đồng bộ tiến độ</h2><p>Đăng nhập cùng một tài khoản trên điện thoại và máy tính. Dữ liệu khách trên trình duyệt được giữ riêng.</p>" +
        btn("Đăng nhập bằng Google", "cloud.login()", "go") +
        "</section>"
      );
    return (
      "<section><h2>" +
      esc(user.email) +
      '</h2><p class="sync-label">' +
      esc(status) +
      '</p><div class="wrap">' +
      btn("Đồng bộ ngay", "cloud.sync(true)") +
      btn("Đăng xuất", "cloud.logout()") +
      "</div></section>"
    );
  }
  async function login() {
    try {
      const res = await fetch(url + "/auth/v1/settings", {
        headers: { apikey: publishableKey },
        cache: "no-store",
      });
      if (!res.ok) throw Error("settings");
      if (!(await res.json()).external?.google)
        return alert(
          "Chủ ứng dụng chưa kích hoạt Google trong Supabase. Tiến độ khách vẫn được lưu trên máy.",
        );
    } catch {
      return alert("Chưa kết nối được Supabase. Hãy kiểm tra mạng và thử lại.");
    }
    const { error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: location.origin + location.pathname,
        queryParams: { prompt: "select_account" },
      },
    });
    if (error) alert("Không mở được đăng nhập Google. Hãy kiểm tra kết nối.");
  }
  function persist() {
    if (!user) {
      localStorage.sprout = JSON.stringify(d);
      return;
    }
    if (!ready || blocked) return;
    dirty = true;
    version++;
    try {
      localStorage.setItem(
        cache(),
        JSON.stringify({ revision, progress: pack(d) }),
      );
      label("Đang chờ đồng bộ");
    } catch {
      label("Thiếu bộ nhớ. Đừng đóng trang trước khi đồng bộ.");
    }
    clearTimeout(timer);
    timer = setTimeout(() => sync(), 600);
  }
  function reset(data) {
    d = data;
    loadCourse();
    queue = [];
    answered = false;
    mode = 0;
    home();
  }
  function guest() {
    reset(JSON.parse(localStorage.sprout || "null") || defaults());
  }
  function failure() {
    label("Chưa đồng bộ · Thử lại khi có mạng");
    if (!ready)
      show(
        '<section><h2>Chưa tải được tài khoản</h2><p>Kiểm tra mạng và cấu hình Supabase. Dữ liệu cũ chưa bị thay đổi.</p><div class="wrap">' +
          btn("Thử lại", "location.reload()") +
          btn("Đăng xuất", "cloud.logout()") +
          "</div></section>",
        4,
      );
  }
  function conflict(remote) {
    blocked = true;
    label("Hai thiết bị có thay đổi khác nhau");
    show(
      "<section><h2>Chọn bản tiến độ để giữ</h2><p>Máy này có " +
        d.logs.length +
        " lượt học. Tài khoản có " +
        remote.progress.logs.length +
        ' lượt. Chọn một bản sẽ thay thế bản còn lại.</p><div class="wrap">' +
        btn("Tải bản máy này", "backup()") +
        btn("Tải bản đám mây", "cloud.download()") +
        btn("Dùng bản đám mây", "cloud.choose(false)") +
        btn("Giữ bản máy này", "cloud.choose(true)") +
        "</div></section>",
      4,
    );
    document.querySelector("nav").hidden = true;
    document.querySelector("nav").inert = true;
    pendingRemote = remote;
  }
  let pendingRemote;
  function choose(local) {
    if (
      !pendingRemote ||
      !confirm("Xác nhận dùng bản đã chọn trên các thiết bị?")
    )
      return;
    const row = pendingRemote;
    pendingRemote = null;
    blocked = false;
    revision = row.revision;
    document.querySelector("nav").hidden = false;
    document.querySelector("nav").inert = false;
    if (local) {
      home();
      persist();
    } else {
      dirty = false;
      localStorage.removeItem(cache());
      label("Đã đồng bộ");
      reset(unpack(row.progress));
    }
  }
  async function sync(force = false) {
    if (!user || busy || blocked || !ready || (!dirty && !force)) return;
    busy = true;
    const stamp = version,
      initialScreen = screen;
    try {
      if (dirty) {
        label("Đang lưu…");
        const payload = {
          revision: revision + 1,
          progress: pack(d),
          user_id: user.id,
        };
        const result = await (
          revision
            ? table()
                .update(payload)
                .eq("user_id", user.id)
                .eq("revision", revision)
            : table().insert(payload)
        )
          .select("revision")
          .maybeSingle();
        if (result.error && result.error.code !== "23505") throw result.error;
        if (!result.data) {
          const remote = await read();
          if (!remote.data) throw Error("missing");
          conflict(remote.data);
          return;
        }
        revision = result.data.revision;
        if (stamp !== version) {
          persist();
          return;
        }
        dirty = false;
        localStorage.removeItem(cache());
      } else {
        const meta = await table()
          .select("revision")
          .eq("user_id", user.id)
          .maybeSingle();
        if (meta.error || !meta.data) throw Error("metadata");
        if (meta.data.revision === revision) {
          if (stamp === version) label("Đã đồng bộ");
          return;
        }
        const { data, error } = await read();
        if (error) throw error;
        if (stamp !== version || dirty) return;
        if (data && data.revision !== revision) {
          if (
            screen !== initialScreen ||
            ![0, 4].includes(screen) ||
            document.activeElement.matches("input,textarea,select")
          ) {
            label("Có tiến độ mới · Về Học tập để cập nhật");
            return;
          }
          const fresh = unpack(data.progress);
          revision = data.revision;
          reset(fresh);
        }
      }
      label("Đã đồng bộ");
    } catch {
      failure();
    } finally {
      busy = false;
      if (dirty && version !== stamp && !blocked) {
        clearTimeout(timer);
        timer = setTimeout(() => sync(), 600);
      }
    }
  }
  async function logout() {
    if (busy || dirty) {
      if (!busy) await sync();
      if (busy || dirty)
        return alert(
          "Chưa lưu xong. Hãy kết nối mạng và đồng bộ trước khi đăng xuất.",
        );
    }
    sessionStorage.removeItem("key");
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) alert("Chưa đăng xuất được. Hãy thử lại.");
    else location.reload();
  }
  async function start() {
    if (!client) {
      ready = true;
      loadCourse();
      home();
      return;
    }
    main.textContent = "Đang tải tiến độ…";
    try {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      user = data.session?.user || null;
      client.auth.onAuthStateChange((event, session) => {
        if (
          event !== "INITIAL_SESSION" &&
          (session?.user?.id || null) !== (user?.id || null)
        ) {
          ready = false;
          blocked = true;
          sessionStorage.removeItem("key");
          location.reload();
        }
      });
      if (!user) {
        ready = true;
        guest();
        return;
      }
      if (sessionStorage.sproutIdentity !== user.id) {
        sessionStorage.removeItem("key");
        sessionStorage.sproutIdentity = user.id;
      }
      const cached = JSON.parse(localStorage.getItem(cache()) || "null");
      if (cached) {
        revision = cached.revision;
        ready = true;
        dirty = true;
        reset(unpack(cached.progress));
        await sync();
        return;
      }
      const result = await read();
      if (result.error) throw result.error;
      if (result.data) {
        revision = result.data.revision;
        label("Đã đồng bộ");
        reset(unpack(result.data.progress));
        ready = true;
      } else {
        const existing = localStorage.sprout;
        const copy =
          existing &&
          confirm(
            "Tài khoản " +
              user.email +
              " chưa có tiến độ. Sao chép dữ liệu khách trên máy này vào tài khoản? Chọn Hủy để bắt đầu mới. Bản khách vẫn còn trên máy.",
          );
        reset(copy ? JSON.parse(existing) : defaults());
        ready = true;
        persist();
        await sync();
      }
    } catch {
      failure();
    }
  }
  function shown(page) {
    screen = document.querySelector(".study") ? -1 : page;
    if (ready && user && screen === 0 && !busy && !dirty) sync(true);
  }
  if (client) {
    window.addEventListener("online", () => sync(true));
    document.addEventListener("visibilitychange", () => sync(!document.hidden));
    setInterval(() => {
      if (!document.hidden) sync(screen === 0 || screen === 4);
    }, 60000);
  }
  return {
    start,
    persist,
    panel,
    login,
    logout,
    sync,
    choose,
    shown,
    download: () => backup(unpack(pendingRemote.progress)),
    canSave: () => ready && !blocked,
    badge: () =>
      !client
        ? ""
        : btn(
            user
              ? '<span class="sync-label">' + esc(status) + "</span>"
              : "Đăng nhập Google",
            user ? "settings()" : "cloud.login()",
            "account",
          ),
  };
})();
