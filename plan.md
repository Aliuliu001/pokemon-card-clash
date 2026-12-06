# 📋 PLAN — POKEMON CARDS CLASH

> File này là **bảng điều khiển công việc**. Mọi task phải được ghi ở đây TRƯỚC KHI làm,
> làm xong 1 task là tick `[x]` + ghi ngày. Lỗi phát hiện trong quá trình làm → ghi vào `bug.md`.
>
> **Quy tắc làm việc (thầy yêu cầu):**
> - Mỗi lần chỉ làm **đúng 2 task** (1 lô), xong lô → push lên GitHub → thầy refresh kiểm tra → mới qua lô sau.
> - Trước khi làm bất kỳ task nào: đọc `HUONG_DAN_AI.md` (cẩm nang) + `process.md` (lịch sử).
> - Sau mọi lần sửa code: bump `?v=N` trong `index.html` (3 chỗ) rồi mới push.
> - Thông báo/alert tiếng Việt, giao diện tiếng Anh.

**Cập nhật lần cuối:** 2026-10-22 — PHASE 1 (Task 1→8) XONG + Task 9 sửa UI ô trắng (`?v=13`) (thầy duyệt 'làm hết mọi bước, không chờ lô')

---

## A. PHASE 1 — HOÀN THIỆN CÁC MỤC HIỆN TẠI *(đang làm)*

### ✅ Bảng theo dõi tiến độ

| Lô | Task | Mô tả ngắn | Trạng thái |
|---|---|---|---|
| **Lô 1** | Task 1 | Avatar Pokémon artwork to rõ (thay sprite nhỏ) | ✅ Xong 2026-10-22 |
| **Lô 1** | Task 2 | Tiến hoá Pokémon theo nấc điểm | ✅ Xong 2026-10-22 |
| **Lô 2** | Task 3 | Gom toàn bộ nút điều khiển vào 1 thanh công cụ | ✅ Xong 2026-10-22 |
| **Lô 2** | Task 4 | Cài đặt gộp 1 bảng phẳng + tách công tắc âm thanh | ✅ Xong 2026-10-22 |
| **Lô 3** | Task 5 | Nhật ký điểm + nút ↶ Hoàn tác | ✅ Xong 2026-10-22 |
| **Lô 3** | Task 6 | Nhắc sao lưu (chưa tải bản sao) | ✅ Xong 2026-10-22 |
| **Lô 4** | Task 7 | Chế độ Máy chiếu (phóng to số/chữ) | ✅ Xong 2026-10-22 |
| **Lô 4** | Task 8 | Màn hình Kết thúc 3 cột + Bảng xếp hạng | ✅ Xong 2026-10-22 |

> Ký hiệu: ⬜ chưa làm · 🔨 đang làm · ✅ xong + đã push · ⚠️ xong nhưng còn lỗi (xem bug.md)
>
> **Ngoại lệ 2026-10-22:** thầy nhắn *"approve all — làm hết tất cả các bước, không cần chờ 2 task"*
> nên Lô 2→3→4 (Task 3–8) được làm liên tục trong 1 lần, gộp chung 1 lần push.

---

### 📌 LÔ 1 — THÂN HÌNH & TIẾN HOÁ *(2 task)*

#### Task 1 — Avatar Pokémon artwork to rõ
- **Vấn đề:** Avatar hiện tại chỉ 56–68px (sprite pixel nhỏ) → học sinh cuối lớp không nhìn thấy,
  có tiến hoá cũng chẳng ai thấy.
- **Cách làm:**
  - `index.html` (2 chỗ avatar team1/team2): đổi `<img>` sang **official-artwork**
    (`.../sprites/pokemon/other/official-artwork/{id}.png` — ảnh to, nét, đã dùng cho card galaxy).
  - Phóng to khung `.team-avatar-box` từ 56/68px lên **~96–112px** (theo màn).
  - CSS `css/style.css`: sửa block `FIT MÀN HÌNH` (`.team-avatar-box`) + công thức
    `max-height` của `.card` để **vẫn không có thanh cuộn dọc ở 1280×633**.
  - Giữ nguyên: hiệu ứng bật/mơm (`avatar-bounce`/`avatar-shake`), khiên 🛡️, confetti.
- **Tiêu chí nghiệm thu:**
  - Avatar thấy rõ từ xa, không vỡ hình, không đè lên chữ "Total Score".
  - 1280×633 / 1366×768 / 1920×1080: **0 thanh cuộn dọc**, 0 lỗi JS console.

#### Task 2 — Tiến hoá Pokémon theo nấc điểm
- **Ý tưởng:** Đội càng nhiều điểm càng "lên cấp", ảnh avatar đổi sang dạng tiến hoá + hào quang.
- **Cách làm:**
  - `js/config.js`: mỗi đội trong `POKEMON_TEAMS` thêm `evos: [{id, name}, ...]` (3 nấc: LV.1 → LV.2 → LV.3).
  - `js/game.js`: hàm mới `updateEvolution(teamKey)` gọi sau mọi lần đổi điểm → đổi `src` artwork + badge LV + glow.
  - Ngưỡng điểm (mặc định **LV.2 = 150đ**, **LV.3 = 400đ**) đặt trong bảng Cài đặt để thầy chỉnh được.
- **Bảng tiến hoá (đã kiểm tra URL artwork đều hoạt động ✔):**
  | Đội | LV.1 | LV.2 | LV.3 |
  |---|---|---|---|
  | PIKACHU | Pikachu (25) | Raichu (26) | Alolan Raichu (10100) |
  | CHARIZARD | Charizard (6) | Mega Charizard X (10034) | Mega Charizard Y (10035) |
  | MEWTWO | Mewtwo (150) | Mega Mewtwo X (10043) | Mega Mewtwo Y (10044) |
  | GARDEVOIR | Gardevoir (282) | Mega Gardevoir (10029) *cần xác minh tên* | — |
  | GENGAR | Gengar (94) | Mega Gengar (10031) *cần xác minh tên* | — |
  | ALOLAN NINETALES / VAPOREON / SHAYMIN / PACHIRISU / VICTINI / TYRANTRUM | dạng hiện tại | *không có dạng tiến hoá* |
  - **Đội không có tiến hoá:** giữ nguyên artwork, vẫn hiện **badge LV.2/LV.3 + hào quang (glow) đổi màu**
    → học sinh vẫn thấy đội mình "lên cấp".
  - Trước khi chốt ID: gọi PokeAPI `/pokemon/{id}` xác minh **tên đúng** của dạng mega/forme (tránh ghép nhầm).
- **Tiêu chí nghiệm thu:**
  - Đổi điểm thấy avatar đổi hình + badge LV nhảy + hiệu ứng glow.
  - Đội không có tiến hoá vẫn hiện LV + glow.
  - Score Settings → Reset về 0 thì LV quay về 1. 0 lỗi JS.

---

### 📌 LÔ 2 — GỌN GIAO DIỆN ĐIỀU KHIỂN *(2 task)*

#### Task 3 — Gom toàn bộ nút điều khiển vào 1 thanh công cụ
- **Vấn đề hiện tại:** nút rải khắp màn hình — RESTART GAME to ở giữa (tốn 1 hàng),
  cụm nút góc dưới trái (⚙️ / Poké Ball / 🔊 / Snorlax), Mimikyu góc dưới phải → mắt phải nhìn 3 chỗ.
- **Cách làm:**
  - Gom thành **1 thanh công cụ duy nhất, đặt giữa dưới** (nền kính mờ, 1 hàng, có chú thích khi rê chuột):
    `⚙️ Settings` · `🎯 Special Cards` · `🔊 SFX` · `🎵 Music` · `📐 Score Range` · `🔄 Restart` · `🏁 End Game`
  - `🔄 Restart` thu nhỏ thành nút trong thanh (bấm ra hộp xác nhận tiếng Việt) — bỏ hàng RESTART to ở giữa.
  - `🏁 End Game` (Mimikyu) đưa vào thanh, bỏ nút tròn lớn fixed góc phải.
  - Giữ nguyên **id** của các nút cũ (`btn-reset`, `btn-settings`, `btn-sound`, `btn-score-settings`,
    `btn-special-mode`, `btn-end-early`) để logic `game.js` không phải sửa nhiều.
- **Tiêu chí nghiệm thu:** mọi nút bấm được, tiếng + hiệu ứng như cũ; màn hình giữa trống trải hơn;
  0 thanh cuộn dọc; 0 lỗi JS.

#### Task 4 — Cài đặt gộp 1 bảng phẳng + tách công tắc âm thanh
- **Vấn đề:** phải mở nhiều hộp con (Settings, Score Range riêng, âm thanh gộp chung 1 nút).
- **Cách làm:**
  - Hợp nhất **Score Range (Snorlax)** vào modal Settings thành **1 bảng phẳng** — thấy tất cả các trường 1 lúc
    (posMin/posMax/negMin/negMax + ngưỡng tiến hoá + số thẻ + thời gian + chế độ hiển thị).
  - Tách âm thanh thành **2 công tắc riêng**: `🔊 Sound effects` và `🎵 Background music`
    (bật/tắt độc lập, nhớ trạng thái bằng SafeStore).
  - Thông báo confirm/alert tiếng Việt, nêu số liệu.
- **Tiêu chí nghiệm thu:** mở 1 lần là thấy đủ cài đặt; chỉnh điểm/âm thanh có hiệu lực ngay;
  reload giữ nguyên lựa chọn; 0 lỗi JS.

---

### 📌 LÔ 3 — AN TOÀN DỮ LIỆU KHI ĐỨNG LỚP *(2 task)*

#### Task 5 — Nhật ký điểm + nút ↶ Hoàn tác
- **Vấn đề:** bấm nhầm nút điểm/SKILL khi đứng lớp → không sửa được, phải chơi lại.
- **Cách làm:** `game.js` giữ mảng `scoreHistory` (đội, ±điểm, loại thẻ, giờ phút);
  mỗi lần áp điểm/đặc biệt → ghi log + hiện dòng nhỏ "TEAM PIKACHU +40 · 10:15" (dạng cuộn, tối đa ~10 dòng gần nhất);
  nút `↶ Undo` hoàn tác lần điểm gần nhất (chạy lại logic điểm tương ứng, không dùng cache).
- **Tiêu chí nghiệm thu:** cộng nhầm → bấm Undo là điểm về đúng như trước; Undo liên tiếp nhiều lần được;
  Undo khi không có lịch sử → báo tiếng Việt "Chưa có gì để hoàn tác".

#### Task 6 — Nhắc sao lưu
- **Vấn đề:** máy dọn/cache là mất hết album ảnh + bài học, thầy phải làm lại.
- **Cách làm:** chấm đỏ/đếm giờ "⚠️ Chưa tải bản sao" hiện trên thanh công cụ sau khi có thay đổi
  (mỗi ~5 phút hiện 1 lần, không làm phiền); bấm là tải ngay file JSON (dùng lại `btn-backup` hiện có);
  sau khi tải ẩn đi và đếm lại.
- **Tiêu chí nghiệm thu:** sửa dữ liệu → hiện nhắc; tải xong → tắt nhắc; backup/restore vẫn đọc được file cũ (v1, v2).

---

### 📌 LÔ 4 — TRÌNH CHIẾU & KẾT THÚC *(2 task)*

#### Task 7 — Chế độ Máy chiếu (Projector mode)
- 1 nút trong thanh công cụ: phóng to số điểm, chữ bảng dữ liệu, nhãn đội; tăng tương phản màu.
- Bật/tắt nhớ trạng thái. Layout vẫn 0 thanh cuộn.

#### Task 8 — Màn hình Kết thúc 3 cột + Bảng xếp hạng
- Game Over: 3 cột (avatar | Correct/Wrong/Special cards | TOTAL SCORE viền vàng) — theo layout thầy đã duyệt.
- Ô nhập tên đội + nút `💾 SAVE SCORE & VIEW RANKING` → bảng xếp hạng lưu theo **tên + ngày**,
  xem lại được qua nhiều buổi (lưu localStorage, có trong file sao lưu JSON).

---

---

### 📸 KẾT QUẢ NGHIỆM THU LÔ 1 (2026-10-22) — ĐÃ PUSH

**Cách làm thực tế (khác 1 chút so dự kiến ở trên):** bảng tiến hoá đặt trong `js/config.js`
dạng `TEAM_EVOLUTIONS` rồi gán thẳng vào `POKEMON_TEAMS[i].evos` — đọc/duyệt dễ hơn là sửa 11 dòng.

**Nghiệm thu thật (trình duyệt thật, 1280×633):**
- ✅ Avatar **68px → 104px**, đổi sang ảnh **official-artwork** (to, nét). 21/21 link ảnh tải thành công
  (gồm cả dạng mega/forme), có dự phòng rơi về sprite nếu link lỗi.
- ✅ Tiến hoá chạy đúng luồng chơi thật: lật thẻ → cộng điểm → **badge LV.2/LV.3 + hào quang xanh/tím + ảnh đổi**
  (Pikachu→Raichu→Alolan Raichu, Charizard→Mega X...); đội không có tiến hoá (Pachirisu...) vẫn hiện badge LV + hào quang.
- ✅ Ngưỡng LV.2/LV.3 chỉnh được trong hộp **CÀI ĐẶT ĐIỂM SỐ** (mặc định 150 / 400), lưu lại qua lần tải trang.
- ✅ Bấm RESTART → điểm 0, về LV.1, tắt hào quang, ảnh về dạng gốc.
- ✅ **0 thanh cuộn dọc** ở cả cấu hình 12 thẻ (của thầy) lẫn 20 thẻ/lượt — bản trước cấu hình **20 thẻ bị tràn 48px**.
- ✅ Thẻ bài 12 thẻ vẫn **144×124** (không nhỏ đi so với bản trước).
- ✅ 0 lỗi JavaScript khi tải và khi chơi; `node --check` sạch; cache-buster `?v=11`.

**Chiều cao bị bù trừ** (để avatar to mà màn hình vẫn vừa): gọn lề bảng thẻ (`pt-8→pt-4`), lề chân trang,
nút RESTART (`py-3→py-1.5`), padding header/panel, và sàn chiều cao thẻ `105px→92px`.

### 📸 KẾT QUẢ NGHIỆM THU LÔ 2 → LÔ 4 (2026-10-22) — ĐÃ PUSH

> Thầy duyệt **"làm hết mọi bước"** → Task 3–8 làm liên tục, gộp 1 lần push (`?v=12`).

**Nghiệm thu thật (trình duyệt thật, 1280×633 / 1366×768, phiên trình duyệt riêng):**

- ✅ **Task 3 — Thanh công cụ 1 chỗ duy nhất:** nút RESTART to ở giữa + cụm nút 2 góc bị gỡ hết,
  gom vào `#game-toolbar` cố định dưới cùng: `⚙️ 📐 🎯 🔊 🎵 📜 📽️ 💾` + `🔄` + `🏁`.
  Đồng hồ đếm ngược cũng chuyển vào đây (xem lỗi #5 trong bug.md — đây là lỗi **có sẵn từ trước**).
  Bật/tắt SFX 🎵📻, Poke Ball 🎯, Lưu/Xóa ảnh → đều bấm được, giữ nguyên id cũ.
- ✅ **Task 4 — Bảng cài đặt phẳng:** hộp Snorlax (Score Range) riêng bị xoá, gộp thành bảng
  📊 ĐIỂM SỐ / TIẾN HOÁ / ÂM THANH ngay trong Settings → thấy hết mọi ô 1 lúc;
  tách **2 công tắc 🔊 hiệu ứng** và **🎵 nhạc nền** + **💻 máy chiếu**, nhớ trạng thái sau khi tải lại;
  hộp Settings **không tự mở nữa khi vào trang** (bản trước mở sẵn, che bàn chơi).
- ✅ **Task 5 — Nhật ký điểm:** mọi lần đổi điểm được ghi (giờ · đội · lý do · tỷ số trước→sau),
  nút `↩ HOÀN TÁC điểm gần nhất` chạy đúng (test: 20 → undo → 0), `🧹 Dọn nhật ký` có hỏi lại tiếng Việt.
- ✅ **Task 6 — Nhắc sao lưu:** badge `⚠️ CHƯA TẢI BẢN SAO` trên thanh công cụ + banner nhỏ phía trên bàn chơi;
  bấm là tải file JSON ngay, sau đó badge tự ẩn. Sao lưu đã **gồm bảng xếp hạng + cài đặt âm thanh/máy chiếu**.
- ✅ **Task 7 — Chế độ Máy chiếu:** bấm `📽️` → phóng to số điểm/chữ bảng + nhãn `P1/P2` thay "Team Pikachu";
  bật/tắt nhớ trạng thái; vẫn **0 thanh cuộn** khi bật.
- ✅ **Task 8 — Màn hình Kết thúc:** banner `🏆 PIKACHU WINS!` + hộp 3 cột
  (avatar HERO + LV | bảng THỐNG KÊ Correct/Wrong/Special/Skip 2 cột | TOTAL SCORE viền vàng),
  ô nhập tên + `💾 SAVE SCORE & VIEW RANKING` + bảng xếp hạng (Tên · Điểm · Ngày) → lưu lại qua nhiều buổi.
- ✅ **0 thanh cuộn dọc** ở mọi tình huống test: mới tải · đang lật thẻ (đồng hồ chạy) · bật máy chiếu ·
  game kết thúc · sau RESTART. Bản trước: đồng hồ đếm ngược xuất hiện làm tràn **53px** (bug.md #5).
- ✅ Thẻ 12 vẫn **144×124**; toolbar cao 50px, cách bảng đội ~21px (không đè);
  `node --check` 2 file sạch; **0 lỗi JavaScript** trong toàn bộ test; `?v=12`.

**Hai lỗi em tự phát hiện + sửa trong lần này (chi tiết trong `bug.md` #4, #5):**
1. Banner kết thúc (fixed→block) đẩy bàn chơi tràn 53px → thêm lớp phủ `.status-overlay` (fixed).
2. Đồng hồ đếm ngược hiện ra lúc chơi → tràn 53px (lỗi **có sẵn**, bản cũ cũng vậy) → chuyển đồng hồ vào thanh công cụ.

---


### ✅ Task 9 (ngoài plan, thầy báo khi xem ảnh) — UI nội dung thẻ: bỏ nền trắng (2026-10-22) — PUSH `?v=13`
- **Vấn đề:** ô chữ/ảnh trên thẻ (đã lật, pill chữ ở mặt trước, hộp phóng to) đều là **trắng chói**;
  ảnh clipart/nhóm chữ có sẵn nền trắng hiện thêm sân trắng → nhìn không hài hoà.
- **Cách làm:** 20 chỗ trong `js/game.js` đổi sang lớp `.card-paper` / `.card-frame` / `.card-chip`
  (nền giấy kem gradient, viền nâu nhạt, đổ bóng trong) + CSS mới trong `style.css`;
  ảnh trong khung dùng `mix-blend-multiply` → **phần trắng trong file ảnh biến mất**, hoà vào nền giấy.
- **Nghiệm thu:** test bằng 3 ảnh thật tạo nền trắng (chữ SHEEP, nhện, rừng có vach trắng):
  mặt trước ✓ (ảnh trong khung kem, chữ trên nền vàng), thẻ đã lật ✓ (ô kem, chip điểm kem),
  hộp phóng to ✓ (nền kem + viền vàng phát sáng); 0 lỗi JS, `node --check` sạch, **0 thanh cuộn**.


### ✅ Task 10 — Avatar Pokémon linh hoạt & Stage an toàn *(hoàn tất 2026-10-24)*
- **Bảng 11 đội × 3 Stage:** mỗi ô có ảnh xem trước, tên, nguồn ảnh và nút **Chọn / Tải ảnh / Dùng S1 / Bỏ ảnh**. Bảng cuộn bên trong Settings, không làm tràn màn hình.
- **Nguồn ảnh:** chọn từ danh sách PokeAPI (Gen 1–9, Mega, Gmax), dán link ảnh công khai hoặc tải ảnh từ máy. Thứ tự hiển thị: ảnh tự chọn → dạng mặc định → avatar gốc.
- **Kho an toàn:** ảnh tải lên được nén vừa đủ hiển thị và lưu vào IndexedDB riêng, không trộn với kho ảnh thẻ. Ảnh cũ dạng dataURL tự chuyển sang kho mới khi mở game.
- **Sao lưu:** file JSON mang theo cả metadata và ảnh Avatar tự tải lên; khôi phục đưa lại vào kho riêng.
- **Stage:** Stage 2/3 đã mở khóa giữ đến hết ván, kể cả bị trừ điểm. Bấm RESTART hoặc đổi đội trả đầy đủ ảnh, badge và hào quang về Stage 1.
- **Kiểm tra:** bảng thực tế có 11 dòng / 33 ô / 88 nút; IndexedDB đọc-ghi thành công; 0 điểm sau khi lên Stage 3 vẫn giữ Stage 3; reset trở về Stage 1; `node --check`, HTML parse và `git diff --check` sạch.

### ✅ Task 11 — Đồng bộ Pokémon đã chọn & số thẻ trong khung *(hoàn tất 2026-12-02)*
- **Đã sửa:** tên của toàn bộ 11 lựa chọn, avatar LV.1 khi chọn/chơi lại/tải lại, và tên trong bảng Settings đều đọc từ Pokémon đã lưu ở Stage 1. Dữ liệu cũ thiếu tên tự nhận lại từ Stage 1, không bắt chọn lại.
- **Giữ nguyên:** chuỗi Stage 2/3 và cách tự điền tiến hóa. Ảnh hỏng chỉ rơi về sprite của Pokémon đã chọn, không quay về Pokémon mặc định của slot.
- **Số thẻ:** vòng số vào hẳn trong dải đầu thẻ; các layout 9/12/16/20 có số liên tục và không mất cột do Tailwind CDN.
- **Nghiệm thu:** dùng bộ dữ liệu riêng cho đủ 11 slot: chọn từng đội đúng tên/ảnh; LV.1 → LV.3 → Chơi lại đúng LV.1; tải lại và khôi phục JSON vẫn đúng. Desktop 1280×633 / 1366×768 / 1920×1080 không có thanh cuộn; mobile 390px không cắt/chồng vòng số. `node --check`, 3 test Node và kiểm tra trình duyệt thật đều pass; cache `?v=20`.

## B. PHASE 2 CŨ — Ý TƯỞNG LƯU THAM KHẢO (không triển khai trong đợt hiện tại)

> Phạm vi âm thanh, card, Skill Mode và mặt sau hiện hành nằm ở mục D bên dưới (quyết định 2026-12-02), thay cho các ý tưởng cũ có xung đột. Không tự thêm combo, hỗ trợ đội hay ưu tiên ôn vào đợt này.

### Mục tiêu
Biến màn hình có hai Pokémon và nút điểm thành một lượt học ngắn, có chiến thuật, nhưng giáo viên vẫn là người đánh giá đúng/sai.

- Hai Pokémon trái/phải lấy **đúng Avatar và Stage hiện tại** của đội đang chơi và đội đối thủ.
- Chọn Stage 1 đổi tên/màu đội thì màn kỹ năng cũng đổi theo; Stage 2/3 chỉ đổi dạng Avatar.
- Trung tâm màn hình là thử thách bài học: **⚡ Trả lời đúng**, **🛡️ Cả đội hỗ trợ**, **SKIP**.
- Bỏ qua/sai được ghi vào danh sách ôn lại ở vòng sau.
- Đúng liên tiếp 3 lần tạo **Skill Burst** bằng hiệu ứng hình ảnh, không nhân điểm để tránh may rủi lấn át học tập.

### Lộ trình

| Lô | Nội dung | Trạng thái |
|---|---|---|
| A | Avatar 2 bên + tiêu đề/màu Skill Arena theo đội/Pokémon thật | ⬜ |
| B | Nút học: đúng, hỗ trợ đội, skip; theo dõi cần ôn | ⬜ |
| C | Combo Skill Burst, ưu tiên ôn vòng sau, backup/cài đặt/test Pages | ⬜ |

> Bản chi tiết: `.hermes/plans/2026-10-24_224000-skill-arena-avatar-and-learning-redesign.md`.

### Ý tưởng giữ cho Phase sau

| Mã | Ý tưởng | Mức độ | Trạng thái |
|---|---|---|---|
| C | Cửa hàng Kỹ năng 🛒 (dùng điểm mua Khiên/Nhân đôi/Cướp/Đóng băng) | Lớn | ⬜ |
| D | Đố vui nhanh — Ai bấm nhanh hơn 🔔 (2 đội bấm chuông) | Lớn | ⬜ |
| E | Rương bí ẩn 🎁 (mỗi 5 thẻ 1 rương: + điểm hoặc sự kiện) | Vừa | ⬜ |

---

## D. KẾ HOẠCH HIỆN HÀNH — ÂM THANH, CARD, SKILL VÀ MẶT SAU (2026-12-02)

**Trạng thái:** Anh đã duyệt hướng sửa và bố cục. Lượt này chỉ cập nhật kế hoạch; CHƯA sửa code, CHƯA kiểm thử tính năng mới, CHƯA đưa bản mới lên mạng. Các ô dưới đây chỉ đánh dấu sau khi có kiểm chứng thật.

**Bản kỹ thuật chi tiết:** `.hermes/plans/2026-12-02_154000-audio-card-hover-skill-proposal.md`.

### D1. Âm thanh — ưu tiên đầu
- [ ] Bấm loa hiện menu phía trên, không bị vùng cuộn thanh công cụ cắt mất: Play game sounds / Play game sounds + music / Mute all.
- [ ] Có Play test sound, tiếng xác nhận khi bật, báo rõ nếu trình duyệt chặn phát hoặc file lỗi; không dùng biểu tượng xanh làm bằng chứng đã phát.
- [ ] Kích hoạt lại đúng lựa chọn đã lưu sau thao tác đầu tiên khi tải trang; kiểm tra đổi tab, tải lại, khôi phục và chuyển nhanh các chế độ. Không phát nhạc chồng.
- [ ] Đồng bộ menu và công tắc trong Settings; không tự bật lại SFX khi tắt SFX mà vẫn giữ nhạc.

### D2. Card khi rê chuột
- [ ] Bỏ phóng chồng ảnh bên trong và thẻ 3D; giữ nhấc nhẹ/sáng viền.
- [ ] Dừng chuột khoảng 0,2 giây hiện bản xem lớn khoảng 1,5 lần từ ảnh gốc, đủ ảnh và trong màn hình; rời chuột thì đóng, bấm vẫn lật bình thường.
- [ ] Không lộ mặt đáp án chưa lật, không che thao tác; ảnh gốc nhỏ thì giới hạn phóng, không hứa tạo thêm chi tiết.

### D3. Bộ kỹ năng đã chốt
- [x] Shield: chặn 1 lần tấn công/lấy điểm/tác động bất lợi, sau đó mất khiên; không cộng dồn. Chặn Steal thì cả hai bên không đổi điểm. Chặn HP Swap nếu đội được bảo vệ sẽ giảm điểm; giữ bảo vệ với thẻ điểm âm. Sửa điểm thủ công/Undo/Restart không bị chặn.
- [x] Double: nhân đôi toàn bộ điểm hiện tại, kể cả âm: 180→360; 0→0; −50→−100. Phép nhân âm này vẫn thực hiện theo yêu cầu, không tự miễn bằng Shield.
- [x] Steal: chỉ 25% và 50%, tính trên điểm đối thủ; chuyển đúng số lấy được sang đội dùng skill. Đối thủ âm/0 thì lấy 0; phần lẻ làm tròn xuống. Ví dụ 25% của 430 là 107.
- [x] HP Swap: đổi toàn bộ điểm hai đội, không thêm thanh HP riêng; cập nhật trình bày Pokémon/cấp theo quy tắc tiến hóa đang có, không thay đổi quy tắc giữ stage đã mở khóa.
- [x] Team Challenge: hiện ✊✋✌️ cùng hai avatar/tên đội hiện tại; học sinh oẳn tù tì trong lớp, quản trò bấm avatar đội thắng. Số thưởng chạy khoảng 3 giây rồi chậm dần, dừng và cộng một lần. Game không tự chọn đội thắng.
- [x] Bonus: 6 loại Poké Ball, chọn 1 quả; quả đó lúc lắc, mở và hiện điểm ngẫu nhiên; khóa những quả khác. Sáu loại có cùng cơ hội thưởng, không gán bóng nào điểm cao hơn. Bố cục 2 hàng × 3 quả trên desktop.
- [x] Xóa HALVE, toàn bộ LOSE, Steal 10% và Steal 75% khỏi lựa chọn/chia thẻ mới. Không thêm bộ Chaos để đưa chúng trở lại. Thẻ điểm âm thông thường và kéo Disarm vẫn giữ.
- [x] Đọc được sao lưu cũ; không tự áp dụng phạt từ skill đã xóa, không âm thầm đổi hiệu ứng của thẻ cũ. Giữ số lượng đã cấu hình của các skill còn dùng; mặc định đang triển khai: Double 2, Shield 2, HP Swap 2, Steal 25% 1, Steal 50% 1, Team Challenge 1, Bonus 1.

### D4. Công thức thưởng CHÍNH THỨC — áp dụng cho cả Challenge và Bonus

**Khoảng thưởng = từ 1,5 × Min điểm cộng đến 1,5 × Max điểm cộng trong Settings.**

- Min/Max ở đây là `SCORE_SETTINGS.posMin` và `SCORE_SETTINGS.posMax`, KHÔNG phải tổng điểm hiện tại, điểm đội cao nhất, hay cộng thêm một Max.
- Ví dụ Settings Min=10, Max=100 → thưởng ngẫu nhiên **15–150 điểm**.
- Ví dụ Min=20, Max=100 → thưởng ngẫu nhiên **30–150 điểm**.
- Điểm đang có của đội, kể cả điểm âm, không làm thay đổi khoảng thưởng. Kết quả thưởng được cộng vào điểm đội nhận đúng một lần.
- Quy ước triển khai điểm nguyên: cận dưới `ceil(1.5*posMin)`, cận trên `floor(1.5*posMax)`; chọn đều các số nguyên trong khoảng, gồm hai đầu. Không dùng danh sách thưởng cố định, không tự tăng cận dưới riêng cho Bonus, không giới hạn theo loại bóng.
- Kiểm tra Settings hợp lệ; nếu khoảng đảo/nghiệm nguyên rỗng thì yêu cầu chỉnh lại, không tự bịa khoảng khác. Chốt cận và kết quả khi chọn đội thắng/quả bóng; lưu trước khi chạy hiệu ứng để reload không đổi thưởng.
- [x] Kiểm tra cận theo công thức (mặc định 10–100 → 15–150), bấm nhiều lần chỉ chốt một thưởng trong lúc chạy và kết quả được lưu vào nhật ký để Undo. UI chặn thao tác chọn lần hai; Restart dọn các bộ đếm chờ.

### D5. Bố cục mặt sau — ĐÃ DUYỆT
- [ ] Từ trên xuống: tên đội đến lượt → vùng ảnh/nội dung chính → hàng thao tác ở dưới, NẰM TRONG khung.
- [ ] Skill và nút phụ sát nhau, căn giữa; skill lớn hơn, có biểu tượng + tên + mô tả ngắn; nút phụ có chữ SKIP/Disarm, không chỉ emoji. Bỏ nút treo ngoài góc phải và nút nằm dưới mép khung.
- [ ] Logo Joy nhỏ hơn, Pokémon làm hình hỗ trợ; không đè ảnh bài học hoặc nút. **GHI CHÚ CỦA ANH: mục logo/Pokémon làm thử trước, CÓ THỂ CÒN THAY ĐỔI sau khi xem thực tế.** Giữ kích thước/vị trí dễ chỉnh.
- [ ] Challenge: biểu tượng oẳn tù tì, hai avatar lớn có tên; sau khi chọn hiện tên đội thắng và số chạy rõ ở giữa, khóa chọn lại.
- [ ] Bonus: lưới 6 bóng có tên dưới ảnh; chọn xong làm nổi quả đó và kết quả thưởng. Không để nút Apply thường cộng thêm trong lúc skill đang xử lý.
- [ ] Kiểm tra tất cả chế độ mặt sau full/image/text/points và nhánh mặt sau trống galaxy; không chỉ sửa một nhánh rồi bỏ sót nhánh đang thấy trong ảnh.

### D5b. Lô đã duyệt 2026-12-02 — thực hiện đủ 4 mục
- [x] Nút 🎵 trên thanh công cụ bấm trực tiếp bật/tắt nhạc nền; sáng khi nhạc bật, tối khi tắt. Hai công tắc SFX/BGM trong Settings còn độc lập; SFX mặc định bật ở phiên mới, lựa chọn đã lưu được giữ.
- [x] Steal 25% và 50% không nhận timer/fuse của dòng bài học, nên không kích hoạt tiếng nổ/bom do hết giờ. Test: đối thủ 430 → 107 / 215; đối thủ âm → 0.
- [x] Team Challenge: bấm đội thắng khóa cả hai lựa chọn, riêng avatar thắng lắc + viền sáng trong lúc quay điểm; chốt điểm thì dừng lắc, giữ viền đến khi đóng.
- [x] Bonus: sáu Pokémon cố định theo Fire/Water/Grass/Electric/Psychic/Ghost và sáu màu, mỗi lần mở lấy ngẫu nhiên một Pokémon khác nhau cho từng hệ; không liên quan mức thưởng.

### D6. Trình tự và nghiệm thu trước phát hành
1. Sửa âm thanh → card hover → skill/công thức thưởng → bố cục; giữ nguyên bài học, kho ảnh, lựa chọn Pokémon, Settings và chế độ khác.
2. Viết test lỗi trước từng nhóm, xác nhận fail rồi sửa và chạy lại. File chính dự kiến: `index.html`, `css/style.css`, `js/game.js`, `js/config.js`; test audio/UI, hover, skill/reward và back-layout trong `tests/`.
3. Mỗi hiệu ứng có nhật ký + Undo đủ cả hai đội/khiên. Kết quả ngẫu nhiên chỉ chốt một lần, không cộng trùng khi double-click, tải lại, mở lại hoặc khôi phục. Restart dọn bộ đếm và sự kiện đang chờ.
4. Chạy `node --check js/game.js`, `node --check js/config.js`, `node --test tests/*.test.js`; kiểm tra browser thật 1280×633, 1366×768, 1920×1080 và màn hẹp. Nút nằm trong khung, không tràn/che nhau, không lỗi console. Tiếng cần kiểm chứng phát thực tế, không chỉ test biểu tượng.
5. Chỉ sau thực thi và nghiệm thu mới tick hoàn tất, ghi `bug.md`/tài liệu lịch sử, tăng phiên bản cache, push và kiểm tra Pages. Nhắc anh Ctrl+Shift+R khi có bản mới; không báo hoàn tất chỉ dựa trên plan.

---

## E. BALANCED / RANDOM CHO ĐIỂM THẺ THƯỜNG (2026-12-06) — ĐÃ THỰC HIỆN

- **Balanced mặc định:** ngưỡng duy nhất `T = 1,5 × ((Min cộng + Max cộng) ÷ 2)`. `|chênh điểm| < T`: cả hai 30% Bomb và bốc toàn khoảng. Tại/vượt ngưỡng: đội dẫn đúng `2/3` Bomb, đội thấp 15%; dùng cùng T để lọc mức điểm kéo hai đội gần nhau. Không làm tròn T.
- **Random:** không đọc điểm hai đội để quyết định Bomb hay mức điểm; sau lá thường đầu tiên, Bomb luôn 30% và mức điểm bốc từ toàn khoảng đang đặt.
- **Giao diện/lưu:** Score Mode có Balanced/Random, thay đổi áp dụng ngay cho lá thường tiếp theo, không làm reset ván. Lựa chọn nằm trong lưu thường và bản sao lưu; dữ liệu cũ/giá trị lạ mặc định Balanced.
- **Nghiệm thu trước phát hành:** test Node kiểm tra biên ngưỡng, xác suất, full-range Random, lưu/khôi phục; kiểm tra trình duyệt thật: đổi mode không thay điểm hoặc tạo lại 20+20 thẻ, tải lại vẫn nhớ mode, helper đổi theo Min/Max. Cache-buster nâng `?v=27`.

## C. QUY TẮC NGHIỆM THU CHUNG (mọi task)
1. `node --check js/game.js && node --check js/config.js` → 0 lỗi cú pháp.
2. Mở game thật (Pages/localhost), bấm thật: không "Missing Data", không lỗi console.
3. Layout 1280×633 / 1366×768 / 1920×1080 → **0 thanh cuộn dọc**.
4. Bump `?v=N` (3 chỗ trong index.html) → commit tiếng Việt → push → verify Pages.
5. Tick `[x]` ở bảng theo dõi + ghi lỗi (nếu có) vào `bug.md`.
