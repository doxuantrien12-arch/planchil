// The public Oxford deck is identical on every device. Only changed cards travel.
const cloud = (() => {
  const { url, publishableKey } = sproutConfig;
  const client =
    url && publishableKey
      ? supabase.createClient(url, publishableKey, {
          auth: {
            flowType: "pkce",
            storageKey: "sprout-ielts-auth",
            detectSessionInUrl: false,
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
      return "<section><h2>Tiến độ trên thiết bị</h2><p>Đăng nhập chưa được kích hoạt. Hãy tải bản sao JSON để chuyển tiến độ sang thiết bị khác.</p></section>";
    if (!user)
      return (
        "<section><h2>Đồng bộ tiến độ</h2><p>Đăng nhập cùng một tài khoản trên điện thoại và máy tính. Dữ liệu khách trên trình duyệt được giữ riêng.</p>" +
        btn("Đăng nhập bằng email", "cloud.login()", "go") +
        "</section>"
      );
    return (
      "<section><h2>" +
      esc(user.email) +
      '</h2><p class="sync-label">' +
      esc(status) +
      '</p><div class="wrap">' +
      btn("Đồng bộ ngay", "cloud.sync(true)") +
      (localStorage.getItem(cache() + ".initial")
        ? btn("Tải bản máy trước đồng bộ", "cloud.initialBackup()") : "") +
      btn("Đăng xuất", "cloud.logout()") +
      "</div></section>"
    );
  }
  const returnUrl = location.origin + location.pathname;
  function message(error, mode) {
    if (mode === "signup" || mode === "forgot") {
      if (/error sending (confirmation|recovery|reset password|password reset) (email|mail)|smtp/i.test(error.message || "")) {
        return "Không gửi được email " + (mode === "signup" ? "xác nhận" : "đặt lại mật khẩu") +
          ". Hãy báo chủ ứng dụng kiểm tra cấu hình gửi thư SMTP.";
      }
      if (error.status >= 500)
        return "Máy chủ chưa xử lý được yêu cầu. Hãy báo chủ ứng dụng kiểm tra nhật ký xác thực và dịch vụ gửi thư.";
    }
    const errors = {
      invalid_credentials: "Email hoặc mật khẩu chưa đúng.",
      email_not_confirmed: "Bạn cần xác nhận email trước khi đăng nhập.",
      user_already_exists:
        "Email đã đăng ký. Hãy đăng nhập hoặc đặt lại mật khẩu.",
      weak_password: "Hãy chọn mật khẩu mạnh hơn, ít nhất 8 ký tự.",
      same_password: "Hãy chọn mật khẩu khác mật khẩu hiện tại.",
      email_address_invalid:
        "Email không hợp lệ hoặc chưa được dịch vụ gửi thư cho phép.",
      email_address_not_authorized:
        "Dịch vụ gửi thư hiện chỉ hỗ trợ thành viên dự án. Chủ ứng dụng cần cấu hình SMTP để gửi cho bạn bè.",
      over_email_send_rate_limit: "Đã chạm hạn mức gửi thư. Hãy thử lại sau.",
      signup_disabled: "Dự án chưa cho phép đăng ký.",
      otp_expired: "Liên kết đã hết hạn. Hãy yêu cầu thư mới.",
    };
    return (
      errors[error.code] ||
      (error.status === 429
        ? "Quá nhiều yêu cầu. Vui lòng thử lại sau."
        : "Chưa hoàn tất. Kiểm tra kết nối hoặc thử lại sau.")
    );
  }
  function login(mode = "signin", address = "", notice = "") {
    const updating = mode === "update",
      signup = mode === "signup",
      forgot = mode === "forgot";
    const title = {
      signin: "Đăng nhập",
      signup: "Tạo tài khoản",
      forgot: "Đặt lại mật khẩu",
      update: "Lưu mật khẩu mới",
    }[mode];
    const isNew = updating || signup;
    const link = (text, action) =>
      '<button type="button" class="authLink" onclick="' +
      action +
      '">' +
      text +
      "</button>";
    const switchTo = (text, name) =>
      link(
        text,
        "cloud.login('" + name + "',document.getElementById('mail').value)",
      );
    const html = `<section class="authBox">
      <img src="buddy.svg" width="116" height="91" alt="">
      <h1>${title}</h1>
      <p>${forgot ? "Mở liên kết trong thư trên cùng trình duyệt vừa yêu cầu." : updating ? "Chọn mật khẩu mới cho tài khoản Sprout." : signup ? "Dùng địa chỉ email bạn có thể mở trên thiết bị này." : "Học tiếp trên điện thoại và máy tính với cùng một tài khoản."}</p>
      <form id="accountForm">
        ${updating ? "" : '<label>Email<input id="mail" type="email" required autocomplete="username" placeholder="ban@example.com"></label>'}
        ${
          forgot
            ? ""
            : `<label>${updating ? "Mật khẩu mới" : "Mật khẩu"}<input type="password" id="pass" required autocomplete="${isNew ? "new-password" : "current-password"}" ${isNew ? 'minlength="8" placeholder="Ít nhất 8 ký tự"' : ""}></label>
          ${isNew ? '<label>Nhập lại mật khẩu<input id="again" required type="password" autocomplete="new-password"></label>' : ""}
          <label class="showPass"><input type="checkbox" onchange="for(const field of this.form.querySelectorAll('#pass,#again'))field.type=this.checked?'text':'password'"> Hiện mật khẩu</label>`
        }
        ${mode === "signin" && localStorage.sprout ? '<label class="showPass"><input type="checkbox" id="copyGuest"> Sao chép dữ liệu khách nếu tài khoản chưa có tiến độ</label>' : ""}
        <p role="status" id="authStatus" aria-live="polite">${esc(notice)}</p>
        <button type="submit" class="go">${forgot ? "Gửi liên kết đặt lại" : title}</button>
        ${updating ? link("Bỏ qua và đăng xuất", "cloud.logout()") : mode === "signin" ? switchTo("Quên mật khẩu?", "forgot") + switchTo("Chưa có tài khoản? Đăng ký", "signup") : switchTo("Quay lại đăng nhập", "signin")}
        ${updating ? "" : link("Tiếp tục với tư cách khách", "home()")}
      </form></section>`;
    if (updating) main.innerHTML = html;
    else show(html, -1);
    const form = document.getElementById("accountForm");
    const output = form.querySelector("#authStatus");
    if (!updating) form.querySelector("#mail").value = address;
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (form.dataset.busy) return;
      const toggle = form.querySelector(".showPass input");
      if (toggle) toggle.checked = false;
      for (const field of form.querySelectorAll("#pass,#again")) field.type = "password";
      const email = form.querySelector("#mail")?.value.trim();
      const password = form.querySelector("#pass")?.value;
      if (isNew && password !== form.querySelector("#again").value) {
        output.textContent = "Hai mật khẩu chưa khớp.";
        return;
      }
      if (mode === "signin") {
        sessionStorage.removeItem("copyGuest");
        if (form.querySelector("#copyGuest")?.checked)
          sessionStorage.copyGuest = email.toLowerCase();
      }
      form.dataset.busy = "1";
      const buttons = form.querySelectorAll("button");
      buttons.forEach((b) => (b.disabled = true));
      output.textContent = "Đang kết nối…";
      try {
        const { data, error } = await (updating
          ? client.auth.updateUser({ password })
          : forgot
            ? client.auth.resetPasswordForEmail(email, {
                redirectTo: returnUrl,
              })
            : signup
              ? client.auth.signUp({
                  email,
                  password,
                  options: { emailRedirectTo: returnUrl },
                })
              : client.auth.signInWithPassword({ email, password }));
        if (error) throw error;
        if (updating) {
          alert("Đã lưu mật khẩu mới.");
          location.reload();
          return;
        }
        if (!form.isConnected) return;
        if (forgot || (signup && !data.session)) {
          login(
            "signin",
            email,
            forgot
              ? "Nếu email đã đăng ký, hãy kiểm tra hộp thư và thư rác để đặt lại mật khẩu."
              : "Kiểm tra hộp thư và thư rác. Nếu nhận được thư xác nhận, mở liên kết trên chính trình duyệt này rồi đăng nhập.",
          );
        }
        // SIGNED_IN reloads the page so account data never mixes with guest state.
      } catch (err) {
        output.textContent = message(err, mode);
      } finally {
        delete form.dataset.busy;
        buttons.forEach((b) => (b.disabled = false));
      }
    };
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
  // PostgreSQL jsonb can reorder object keys on a round trip.
  const canonical = (data) => JSON.stringify(data, (_, value) =>
    value && typeof value === "object" && !Array.isArray(value)
      ? Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)))
      : value,
  );
  const empty = (p) => !p.logs.length && !p.changes.length &&
    p.goal === 10 && p.limit === 5 && (!p.level || p.level === "A1") &&
    !p.minutes && !p.dark && !p.time && !p.model;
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
            : table().upsert(payload, { onConflict: "user_id", ignoreDuplicates: true })
        )
          .select("revision")
          .maybeSingle();
        if (result.error && result.error.code !== "23505") throw result.error;
        if (!result.data) {
          const remote = await read();
          if (!remote.data) throw Error("missing");
          const row = remote.data;
          const fresh = unpack(row.progress);
          // Two tabs can both see a missing row, or retry a committed insert.
          if (canonical(payload.progress) === canonical(row.progress)) {
            revision = row.revision;
            if (stamp !== version) return persist();
          } else if (!revision && empty(row.progress)) {
            revision = row.revision;
            return persist();
          } else if (!revision && stamp === version) {
            // A different device populated this new account first.
            if (!empty(payload.progress))
              localStorage.setItem(cache() + ".initial", JSON.stringify(payload.progress));
            revision = row.revision;
            reset(fresh);
          } else {
            return conflict(row);
          }
          dirty = false;
          localStorage.removeItem(cache());
          label("Đã đồng bộ");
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
      const params = new URLSearchParams(location.search);
      const code = params.get("code");
      if (code || params.has("error") || location.hash.startsWith("#error=")) {
        history.replaceState(null, "", location.pathname);
        const result = code
          ? await client.auth.exchangeCodeForSession(code)
          : null;
        if (!result?.data?.session) {
          alert(
            "Liên kết không còn hợp lệ hoặc đã được mở ở trình duyệt khác. Hãy thử đăng nhập hoặc yêu cầu đặt lại mật khẩu.",
          );
        } else if (result.data.redirectType === "recovery") {
          login("update");
          return;
        }
      }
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
      const copyGuest = sessionStorage.copyGuest && sessionStorage.copyGuest === user.email?.toLowerCase();
      sessionStorage.removeItem("copyGuest");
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
        reset(copyGuest && existing ? JSON.parse(existing) : defaults());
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
    initialBackup: () => backup(unpack(JSON.parse(localStorage.getItem(cache() + ".initial")))),
    download: () => backup(unpack(pendingRemote.progress)),
    canSave: () => ready && !blocked,
    badge: () =>
      !client
        ? ""
        : btn(
            user
              ? '<span class="sync-label">' + esc(status) + "</span>"
              : "Đăng nhập / Đăng ký",
            user ? "settings()" : "cloud.login()",
            "account",
          ),
  };
})();
