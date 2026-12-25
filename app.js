const main = document.querySelector("main"),
  engine = FSRS.fsrs({ request_retention: 0.9 });
let d = JSON.parse(localStorage.sprout || "null") || {
    cards: seed,
    logs: [],
    limit: 5,
    goal: 10,
  },
  queue = [],
  mode = 0,
  start,
  grade,
  idx,
  task,
  expected,
  answered = false;
const esc = (x) =>
  String(x ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const icon = (x) => '<i data-lucide="' + x + '"></i>',
  btn = (label, fn, c = "") =>
    '<button class="' + c + '" onclick="' + fn + '">' + label + "</button>";
const day = (offset = 0) => {
  let t = new Date();
  t.setDate(t.getDate() + offset);
  return t.toLocaleDateString("sv-SE");
};
const count = (k) => d.logs.filter((l) => l.day === day(k)).length;
function streak() {
  let n = 0,
    k = count(0) ? 0 : -1;
  while (count(k--)) n++;
  return n;
}
function save() {
  localStorage.sprout = JSON.stringify(d);
}
function show(html, page = 0) {
  document.body.classList.toggle("dark", !!d.dark);
  document.querySelector("nav").innerHTML = [
    "Học tập",
    "Thư viện",
    "Luyện tập",
    "Thống kê",
    "Cài đặt",
  ]
    .map((s, i) =>
      btn(
        icon(
          ["house", "book-open", "dumbbell", "chart-column", "settings"][i],
        ) + s,
        ["home()", "library()", "practice()", "stats()", "settings()"][i],
        i === page ? "active" : "",
      ),
    )
    .join("");
  score.innerHTML = "🔥 " + streak() + "　⚡ " + d.logs.length * 10 + " XP";
  main.innerHTML = html;
  lucide.createIcons();
  window.scrollTo(0, 0);
}
const ids = () => d.cards.map((_, i) => i),
  due = () =>
    ids()
      .filter(
        (i) => d.cards[i].state && new Date(d.cards[i].state.due) <= new Date(),
      )
      .sort(
        (a, b) =>
          new Date(d.cards[a].state.due) - new Date(d.cards[b].state.due),
      );
const bar = (v, n) =>
  '<div class="bar"><div style="width:' +
  Math.min(100, (v / n) * 100) +
  '%"></div></div>';
const tile = (emoji, title, sub, fn) =>
  btn(
    '<div class="badge">' +
      emoji +
      "</div><span>" +
      esc(title) +
      "<small>" +
      esc(sub) +
      "</small></span>" +
      icon("chevron-right"),
    fn,
    "tile",
  );
const groups = () => [...new Set(d.cards.map((c) => c.topic))];
const group = (k) => ids().filter((i) => d.cards[i].topic === groups()[k]);
function week(n = 7) {
  return (
    '<div class="week">' +
    Array.from({ length: n }, (_, i) => {
      let k = i - n + 1;
      return (
        '<b title="' +
        day(k) +
        " • " +
        count(k) +
        ' lượt" class="' +
        (count(k) ? "yes" : "") +
        '">' +
        Number(day(k).slice(-2)) +
        "</b>"
      );
    }).join("") +
    "</div>"
  );
}
function awards() {
  return [
    ["🌱", "Bước đầu", d.logs.length],
    ["🔥", "3 ngày liên tiếp", streak() >= 3],
    ["🏆", "500 XP", d.logs.length >= 50],
  ]
    .map(([e, s, a]) => "<p>" + e + " " + s + " " + (a ? "✅" : "🔒") + "</p>")
    .join("");
}
function fresh() {
  let n =
    d.limit - d.logs.filter((l) => l.day === day() && l.first && !l.g).length;
  let a = [];
  for (let i of unit(current())) {
    let c = d.cards[i];
    if (c.state) continue;
    if (!c.grammar && n-- <= 0) break;
    if (a.length >= d.limit + 2) break;
    a.push(i);
  }
  return a;
}
function home() {
  let list = fresh(),
    n = due().length;
  show(`<div class="grid"><div><article><img src="buddy.svg" alt=""><em>IELTS 6.0 • 12 THÁNG</em><h1>Cùng học nào!</h1><p>Hôm nay có <b>${n} thẻ cần ôn</b> và ${list.length} thẻ mới trong kế hoạch.</p>${btn("Bắt đầu học " + icon("arrow-right"), n+list.length?"begin([...due(),...fresh()])":"begin(unit(current()))", "go")}</article>
${plan()}
<div class="row"><h2>Hành trình của bạn</h2><small>${ids().filter((i) => d.cards[i].state).length}/${d.cards.length} thẻ đã học</small></div>
${groups()
  .map((s, k) => {
    if(syllabus.includes(s)&&s!==syllabus[current()-1])return "";
    let a = group(k);
    return tile(
      ["👋", "⏰", "🎒", "🌎"][k] || "📌",
      s,
      a.filter((i) => d.cards[i].state).length +
        "/" +
        a.length +
        " thẻ • " +
        a.filter((i) => d.cards[i].grammar).length +
        " ngữ pháp",
      "begin(group(" + k + "))",
    );
  })
  .join("")}</div>
<div><section><h2>🎯 Mục tiêu hôm nay</h2><div class="row">Số lượt học <b>${count(0)} / ${d.goal}</b></div>${bar(count(0), d.goal)}<small>${count(0) >= d.goal ? "Hoàn thành rồi!" : "Mỗi lượt học nhận 10 XP"}</small><hr><h2>🔥 ${streak()} ngày liên tiếp</h2>${week()}<small>7 ngày gần nhất</small></section><section><h2>🏅 Huy hiệu</h2>${awards()}</section></div></div>`);
}
const modes = [
  "Kết hợp",
  "Lật thẻ",
  "Gõ từ tiếng Anh",
  "Trắc nghiệm",
  "Nghe và viết",
  "Điền từ",
  "Sắp xếp câu",
  "Dịch Việt → Anh",
  "Sửa lỗi sai",
  "Đặt câu với Gemini",
  "Chia động từ",
];
function practice() {
  show(
    '<div class="center"><h1>Luyện tập</h1><section>Kiểu bài<select onchange="mode=+this.value">' +
      modes
        .map(
          (s, i) =>
            "<option " +
            (mode === i ? "selected" : "") +
            ' value="' +
            i +
            '">' +
            s +
            "</option>",
        )
        .join("") +
      "</select><p>Luyện thêm cũng cập nhật lịch FSRS. Có thể vượt giới hạn thẻ mới.</p>" +
      ["Tất cả", "Từ vựng", "Ngữ pháp", "Yêu thích", "Sổ lỗi sai", "Đến hạn"]
        .map((s, i) =>
          tile(
            ["🎲", "📗", "📝", "❤️", "📕", "📅"][i],
            s,
            "",
            "train(" + i + ")",
          ),
        )
        .join("") +
      "</section></div>",
    2,
  );
}
function train(k) {
  begin(
    k === 5
      ? due()
      : shuffle(
          ids().filter((i) => {
            let c = d.cards[i];
            if (mode === 8 && !c.grammar) return false;
            return [true, !c.grammar, c.grammar, c.star, c.error][k];
          }),
        ),
    mode,
  );
}
function shuffle(a) {
  for (let j = a.length - 1; j > 0; j--) {
    let k = Math.floor(Math.random() * (j + 1));
    [a[j], a[k]] = [a[k], a[j]];
  }
  return a;
}
function begin(a, m = 0) {
  queue = a.filter(
    (i) => m !== 10 || d.cards[i].grammar || d.cards[i].type === "verb",
  );
  mode = m;
  if (!queue.length)
    return show(
      '<section>Chưa có thẻ phù hợp hoặc đã xong kế hoạch hôm nay.<div class="wrap">' +
        btn("Luyện thêm", "practice()") +
        btn("Trang chủ", "home()") +
        "</div></section>",
    );
  question();
}
function speak(lang) {
  speechSynthesis.cancel();
  let u = new SpeechSynthesisUtterance(d.cards[idx].word);
  u.lang = lang ? "en-US" : "en-GB";
  u.rate = 0.85;
  speechSynthesis.speak(u);
}
const audioButtons = () => btn("🔊 UK", "speak(0)") + btn("🔊 US", "speak(1)");
const norm = (x) =>
  String(x)
    .trim()
    .toLowerCase()
    .replace(/[.?!]+$/, "")
    .replace(/\s+/g, " ");
function question() {
  idx = queue[0];
  let c = d.cards[idx],
    w = c.word,
    e = c.example || "",
    pos = e.includes(w)?e.indexOf(w):e.toLowerCase().indexOf(w.toLowerCase());
  task = mode || (!c.state ? 1 : 1 + Math.floor(Math.random() * 8));
  if (task === 8 && !c.grammar) task = 5;
  if (
    ([5, 8, 10].includes(task) && pos < 0) ||
    ([6, 7].includes(task) && (!e || !c.translation))
  )
    task = 2;

  if (task === 8 && !["am", "are", "reads", "protect"].includes(w)) task = 5;
  expected = [6, 7, 8].includes(task) ? e : w;
  let prompt = [
    null,
    c.grammar ? c.type || w : w,
    c.meaning,
    w,
    "Nghe và gõ lại",
    e.slice(0, pos) + "____" + e.slice(pos + w.length),
    shuffle(e.split(" ")).join(" / "),
    c.translation,
    e.slice(0, pos) +
      (c.grammar
        ? { am: "is", reads: "read", are: "is", protect: "protects" }[w] ||
          w + "s"
        : w + "s") +
      e.slice(pos + w.length),
    w,
    e.slice(0, pos) +
      "____ (" +
      (c.family === "be" ? "be" : w === "reads" ? "read" : w) +
      ")" +
      e.slice(pos + w.length),
  ][task];
  let opts = shuffle([
    ...new Set(d.cards.map((x) => x.meaning).filter((x) => x !== c.meaning)),
  ]).slice(0, 3);
  opts = shuffle([...opts, c.meaning]);
  if (task === 3) expected = c.meaning;
  answered = false;
  grade = 0;
  start = Date.now();
  show(`<section class="center study"><div class="row">${btn(icon("x"), "home()")}<b>${modes[task]} • Còn ${queue.length}</b>${btn(c.star ? "❤️" : "♡", "favorite(this)")}</div><p>${esc(c.topic)} · ${c.grammar ? "Ngữ pháp" : "Từ vựng"}</p><h1>${esc(prompt)}</h1>
${[1, 3, 4].includes(task) ? '<div class="wrap">' + audioButtons() + "</div>" : ""}
<div id="response">${task === 1 ? btn("Xem đáp án", "reveal()", "go center") : task === 3 ? opts.map((o) => btn(esc(o), "reveal(this.textContent)", "tile")).join("") : '<form onsubmit="event.preventDefault();check()"><input autocomplete="off" id="answer" placeholder="' + (task === 9 ? "Viết một câu với từ trên" : "Nhập đáp án") + '"><div class="wrap">' + btn("Kiểm tra", "", "go") + "</div></form>"}<div class="wrap">${btn("Chưa nhớ", "reveal('')")}</div></div></section>`);
}
function favorite(el) {
  let c = d.cards[idx];
  c.star = !c.star;
  save();
  el.textContent = c.star ? "❤️" : "♡";
}
async function check() {
  let v = answer.value;
  if (task !== 9) return reveal(v);
  let node = response;
  let r = await ai(
    "Sửa câu, nhận xét bằng tiếng Việt và đánh giá việc dùng từ " +
      expected +
      ". Trả JSON {ok:boolean,feedback:string}. Câu: " +
      v,
  );
  if (r && node.isConnected) reveal(v, r);
}
function info(c) {
  return (
    `<h2>${esc(c.image)} ${esc(c.word)} · ${esc(c.meaning)}</h2><p>${esc(c.ipa ? "/" + c.ipa + "/" : "")} ${esc(c.type)}</p>${esc(c.definition)}<h3>${esc(c.example)}</h3><p>${esc(c.translation)}</p>` +
    ["phrase", "synonym", "antonym", "family", "note"]
      .map((k, i) =>
        c[k]
          ? "<div>" +
            ["Cụm từ", "Đồng nghĩa", "Trái nghĩa", "Họ từ", "Ghi chú"][i] +
            " · " +
            esc(c[k]) +
            "</div>"
          : "",
      )
      .join("")
  );
}
function reveal(v, r) {
  if (answered) return;
  answered = true;
  let ok = r ? r.ok : norm(v) === norm(expected);
  grade = v === undefined ? 0 : !ok ? 1 : Date.now() - start > 15000 ? 2 : 3;
  response.innerHTML =
    (grade
      ? "<b>" +
        (ok ? "✅ Chính xác" : "🔍 Khác đáp án mẫu") +
        " · " +
        esc(v) +
        "</b><p>" +
        esc(r?.feedback) +
        "</p>"
      : "") +
    info(d.cards[idx]) +
    '<div class="wrap">' +
    audioButtons() +
    "</div><hr>Chọn mức nhớ để lên lịch ôn" +
    (grade ? " • Gợi ý màu xanh" : "") +
    '<div class="wrap">' +
    ["Quên", "Khó", "Nhớ", "Dễ"]
      .map((s, i) =>
        btn(s, "rate(" + (i + 1) + ")", grade === i + 1 ? "go" : ""),
      )
      .join("") +
    "</div>";
}
function rate(g) {
  if (!answered) return;
  let c = d.cards[idx],
    first = !c.state;
  c.state = engine.repeat(c.state || FSRS.createEmptyCard(), new Date())[
    g
  ].card;
  c.error = g === 1;
  d.logs.push({ day: day(), first, g: c.grammar, rating: g, idx });
  save();
  queue.shift();
  if (queue.length) question();
  else
    show(
      '<section class="center study"><img width="160" src="buddy.svg"><h1>Hoàn thành phiên học!</h1><p>Hôm nay bạn đã học ' +
        count(0) +
        " lượt. Thẻ quên sẽ sớm đến hạn ôn lại.</p>" +
        btn("Về trang chủ", "home()", "go center") +
        "</section>",
    );
}
const fields = {
  word: "Từ / đáp án",
  meaning: "Nghĩa",
  topic: "Chủ đề",
  ipa: "IPA",
  type: "Từ loại / công thức",
  definition: "Định nghĩa / giải thích",
  example: "Ví dụ",
  translation: "Dịch ví dụ",
  phrase: "Cụm từ",
  synonym: "Đồng nghĩa",
  antonym: "Trái nghĩa",
  family: "Họ từ",
  image: "Emoji minh họa",
  note: "Ghi chú",
};
function library() {
  show(
    '<div class="center"><div class="row"><h1>Thư viện</h1>' +
      btn("+ Thêm thẻ", "edit()", "go") +
      '</div><section><details><summary>Nhập Excel, CSV hoặc đoạn văn</summary>Chỉ mở tệp đáng tin cậy, dùng hàng tiêu đề như tệp mẫu.<div class="wrap">' +
      btn("Xuất Excel mẫu và bộ thẻ", "sheet()") +
      '</div><input type=file accept=".xlsx,.csv" onchange="readSheet(this.files[0])"><textarea id="passage" placeholder="Dán đoạn tiếng Anh để gửi Gemini"></textarea>' +
      btn("Trích xuất bằng Gemini", "extract()") +
      '</details><input oninput="renderList(this.value)" placeholder="Tìm từ, nghĩa hoặc chủ đề"><div id="cards"></div></section></div>',
    1,
  );
  renderList("");
}
function renderList(q) {
  cards.innerHTML = d.cards
    .map((c, i) =>
      norm([c.word, c.meaning, c.topic].join(" ")).includes(norm(q))
        ? "<details><summary>" +
          esc(c.image) +
          " " +
          esc(c.word) +
          " · " +
          esc(c.meaning) +
          (c.star ? " ❤️" : "") +
          "</summary>" +
          info(c) +
          "<p>Ôn tiếp · " +
          (c.state ? new Date(c.state.due).toLocaleString("vi") : "Mới") +
          '</p><div class="wrap">' +
          btn("Sửa", "edit(" + i + ")") +
          btn("Học", "begin([" + i + "])") +
          "</div></details>"
        : "",
    )
    .join("");
}
function edit(i = -1) {
  let c = d.cards[i] || {};
  show(
    '<section class="center"><h2>Thông tin thẻ</h2><form id="editor"><select name="grammar"><option>Từ vựng</option><option ' +
      (c.grammar ? "selected" : "") +
      ">Ngữ pháp</option></select>" +
      Object.keys(fields)
        .map(
          (k) =>
            fields[k] +
            '<input name="' +
            k +
            '" value="' +
            esc(c[k]) +
            '" ' +
            (["word", "meaning"].includes(k) ? "required" : "") +
            ">",
        )
        .join("") +
      '<button class="go">Lưu thẻ</button></form></section>',
    1,
  );
  editor.onsubmit = (e) => {
    e.preventDefault();
    let a = clean(Object.fromEntries(new FormData(editor)));
    if (!a.word || !a.meaning) return alert("Thiếu từ hoặc nghĩa");
    d.cards[i < 0 ? d.cards.length : i] = { ...c, ...a };
    save();
    library();
  };
}
function clean(a) {
  let b = { grammar: ["true", "1", "ngữ pháp"].includes(norm(a.grammar)) };
  for (let k in fields) b[k] = String(a[k] ?? "").trim();
  b.topic ||= "Cá nhân";
  return b;
}
function sheet() {
  let book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(
    book,
    XLSX.utils.json_to_sheet(d.cards.map(clean)),
    "Sprout",
  );
  XLSX.writeFile(book, "Sprout.xlsx");
}
async function readSheet(file) {
  try {
    let b = XLSX.read(await file.arrayBuffer(), { codepage: 65001 });
    add(XLSX.utils.sheet_to_json(b.Sheets[b.SheetNames[0]]));
  } catch {
    alert("Không đọc được tệp");
  }
}
function add(rows) {
  let seen = new Set(
      d.cards.map((c) => norm(c.word + " " + c.topic + " " + c.example)),
    ),
    n = 0;
  for (let a of rows) {
    let b = clean(a),
      k = norm(b.word + " " + b.topic + " " + b.example);
    if (!b.word || !b.meaning || seen.has(k)) continue;
    seen.add(k);
    d.cards.push(b);
    n++;
  }
  save();
  library();
  alert("Đã thêm " + n + " thẻ");
}
async function ai(prompt) {
  if (!sessionStorage.key)
    return alert("Nhập khóa Gemini trong Cài đặt trước.");
  try {
    let r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" +
        encodeURIComponent(d.model || "gemini-2.5-flash") +
        ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": sessionStorage.key,
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" },
        }),
      },
    );
    if (!r.ok) throw Error(r.status);
    return JSON.parse((await r.json()).candidates[0].content.parts[0].text);
  } catch (e) {
    alert(
      "Gemini chưa phản hồi hợp lệ. Kiểm tra khóa, model và hạn mức. " +
        e.message,
    );
  }
}
async function extract() {
  let rows = await ai(
    "Trích tối đa 10 từ A1 từ văn bản sau. Trả JSON array với trường " +
      Object.keys(fields).join(",") +
      ". meaning, translation và topic tiếng Việt, image dùng emoji, example tiếng Anh chứa từ. Văn bản: " +
      passage.value,
  );
  if (Array.isArray(rows)) add(rows);
}
function stats() {
  let a = d.logs.filter((x) => !x.first);
  show(
    '<div class="center"><h1>Thống kê</h1><section><h2>⚡ ' +
      10 * d.logs.length +
      " XP · " +
      streak() +
      " ngày liên tiếp</h2><p>Tỷ lệ tự đánh giá nhớ khi ôn · " +
      (a.length
        ? Math.round((100 * a.filter((x) => x.rating > 1).length) / a.length) +
          "%"
        : "Chưa có lượt ôn") +
      "</p><h3>Hoạt động 35 ngày qua</h3>" +
      week(35) +
      "<hr><h3>Lịch ôn hiện tại</h3>Đến hạn ngay · " +
      due().length +
      Array.from({ length: 7 }, (_, k) => {
        let n = d.cards.filter(
          (c) =>
            c.state &&
            new Date(c.state.due) > new Date() &&
            new Date(c.state.due).toLocaleDateString("sv-SE") === day(k),
        ).length;
        return (
          "<div>" + day(k) + " · " + n + " thẻ</div>" + bar(n, d.cards.length)
        );
      }).join("") +
      awards() +
      "</section></div>",
    3,
  );
}
function settings() {
  show(
    `<div class="center"><h1>Cài đặt</h1><section><div class="wrap">${btn("🌗 Sáng / tối", "d.dark=!d.dark;save();settings()")}</div>Giới hạn từ mới trong kế hoạch<input type="number" min="1" value="${d.limit}" onchange="d.limit=Math.max(1,Math.floor(+this.value));save()">Mục tiêu lượt học mỗi ngày<input type="number" min="1" value="${d.goal}" onchange="d.goal=Math.max(1,Math.floor(+this.value));save()">Giờ nhắc khi mở ứng dụng<input type="time" value="${esc(d.time)}" onchange="d.time=this.value;save()"><hr><h2>Gemini (tùy chọn)</h2><p>Chỉ dùng khóa riêng có giới hạn, thuộc dự án chưa bật thanh toán. Khóa lưu trong tab này. Khi dùng AI, nội dung nhập sẽ gửi tới Google.</p>Model<input value="${esc(d.model || "gemini-2.5-flash")}" onchange="d.model=this.value.trim();save()">API key<input type="password" autocomplete="off" placeholder="${sessionStorage.key ? "Đã lưu trong tab" : "Chưa có khóa"}" onchange="sessionStorage.key=this.value.trim()"><hr><h2>Dữ liệu trên trình duyệt này</h2>${btn("Tải bản sao JSON", "backup()")}<p>Khôi phục từ bản sao JSON</p><input type=file accept=".json" onchange="restore(this.files[0])"></section></div>`,
    4,
  );
}
function backup() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(d)], { type: "application/json" }),
  );
  a.download = "sprout-" + day() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function restore(file) {
  try {
    let b = JSON.parse(await file.text());
    if (
      !Array.isArray(b.logs) ||
      !Array.isArray(b.cards) ||
      !b.cards.every(
        (c) => typeof c.word === "string" && typeof c.meaning === "string",
      ) ||
      ![b.limit, b.goal].every((x) => Number.isInteger(x) && x > 0)
    )
      throw Error();
    if (confirm("Thay thế toàn bộ dữ liệu hiện tại bằng bản sao này?")) {
      d = b;loadCourse();
      save();
      home();
    }
  } catch {
    alert("Bản sao không hợp lệ");
  }
}
setInterval(() => {
  if (
    d.time &&
    new Date().toTimeString().slice(0, 5) === d.time &&
    d.reminded !== day()
  ) {
    d.reminded = day();
    save();
    alert("Đến giờ học cùng Sprout! " + due().length + " thẻ đang chờ ôn.");
  }
}, 15000);
loadCourse();home();
if ("serviceWorker" in navigator && location.protocol !== "file:")
  navigator.serviceWorker.register("./sw.js");
