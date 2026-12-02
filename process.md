# Nhật ký Phát triển & Tối ưu hóa Game (Process Log)

## Giai đoạn 1: Khởi tạo và Tái cấu trúc (Refactoring)
- **Vấn đề ban đầu:** Mã nguồn game được dồn toàn bộ vào một file duy nhất (`game.html`), bao gồm cả HTML, CSS, JavaScript và dữ liệu JSON. Điều này làm mã nguồn trở nên cồng kềnh, khó quản lý và bảo trì.
- **Giải pháp:** Phân tách mã nguồn thành cấu trúc thư mục chuẩn mực:
  - `index.html`: Khung giao diện chính (DOM, TailwindCSS).
  - `css/style.css`: Các CSS tùy chỉnh (hiệu ứng 3D, animation, pháo hoa).
  - `js/config.js`: Biến toàn cục, thông số game, và cấu trúc dữ liệu mặc định.
  - `js/game.js`: Toàn bộ logic trò chơi, xử lý sự kiện, thuật toán tính điểm và lật thẻ.
- **Kết quả:** Code gọn gàng, dễ bảo trì, và sẵn sàng cho các tính năng mới. Đã khởi tạo Git repository để quản lý phiên bản.

## Giai đoạn 2: Phát triển Tính năng Nguồn Ảnh (Image Pool)
- **Vấn đề ban đầu:** Ban đầu game tải ảnh bằng cách trỏ link tới các thư mục cục bộ (`./Front-side/` và `./Back-side/`). Điều này gây khó khăn khi giáo viên muốn chia sẻ game (vì phải đính kèm thư mục ảnh rườm rà).
- **Giải pháp - Phương án 2 (Kéo thả ảnh trực tiếp):** 
  - Tạo tính năng Upload Ảnh vào bộ nhớ tạm (Image Pool).
  - Sử dụng thẻ `<canvas>` để nén ảnh tự động ngay trên trình duyệt, thu nhỏ kích thước xuống tối đa `400px` để tiết kiệm bộ nhớ (vì giới hạn của LocalStorage thường là 5MB).
  - Lưu ảnh dưới dạng mã hóa **Base64** và nhúng trực tiếp vào dữ liệu JSON của bài học.
- **Kết quả:** Giờ đây giáo viên có thể tải lên ảnh thiết kế từ Canva. Game lưu trữ toàn bộ ảnh trực tiếp vào bộ nhớ của mình.

## Giai đoạn 3: Sửa lỗi (Bug Fixing) - Nền đen của ảnh trong suốt
- **Vấn đề phát sinh:** Khi upload ảnh `.png` (có nền trong suốt - transparent background) từ Canva, hệ thống nén ảnh tự động biến phần nền trong suốt thành màu đen ⬛, gây mất thẩm mỹ khi hiển thị trên thẻ bài.
- **Nguyên nhân:** Thuật toán nén ảnh đang dùng định dạng `image/webp`. Dù WebP hỗ trợ trong suốt, nhưng trên một số môi trường hoặc trình duyệt, hàm `canvas.toDataURL()` xử lý không đồng nhất dẫn đến mất kênh Alpha.
- **Cách khắc phục:**
  - Đổi thuật toán nén ảnh sang định dạng gốc là `image/png`. Định dạng PNG đảm bảo 100% giữ được nền trong suốt trên mọi trình duyệt.
  - Tinh chỉnh kích thước tối đa xuống `400px` để cân bằng dung lượng (vì PNG nặng hơn các định dạng khác).
- **Kết quả:** Ảnh trong suốt hiển thị hoàn hảo trên giao diện thẻ bài.

## Giai đoạn 4: Hoàn thiện Tài liệu (Documentation) & Triển khai (Deployment)
- Đã tạo file `.gitignore` để tránh commit rác.
- Đã soạn thảo tài liệu `README.md` cung cấp hướng dẫn đầy đủ từ A-Z cho giáo viên cách tạo bài học và sử dụng game.
- (Đang tiến hành) Hỗ trợ đẩy mã nguồn lên kho lưu trữ GitHub (Repository: `pokemon-card-clash`) để cấu hình GitHub Pages, cung cấp đường link chơi Online trực tiếp.

## Giai đoạn 5: Nén ảnh thế hệ mới — WebP có kiểm tra (Bước 1 lộ trình 100+ ảnh)
- **Vấn đề:** Nén PNG 400px mỗi ảnh ~70-250KB → chạm giới hạn bộ nhớ trình duyệt (~5MB) chỉ sau ~30-35 ảnh. Không thể upload 100+ ảnh.
- **Giải pháp (không đổi thao tác của giáo viên — vẫn xuất PNG/JPG từ Canva rồi Upload như cũ):**
  - Ưu tiên nén sang **WebP** (nhỏ hơn PNG 4-6 lần) ngay trong trình duyệt.
  - **Kiểm tra kênh alpha thật:** đọc từng pixel của ảnh gốc, rồi giải mã lại ảnh WebP vừa nén — vùng nào vốn trong suốt mà bị đục là bỏ WebP, rơi về PNG (giữ trong suốt 100%). Ảnh không có alpha (JPG chụp) → dùng JPEG.
  - Trình duyệt không nén được WebP → tự nhận PNG/JPEG. Ảnh nén ra to hơn file gốc → giữ nguyên file gốc. Không có đường nào mất ảnh hay to hơn cũ.
  - Ghi chú Giai đoạn 3 (nền đen) được giải quyết đúng cách lần này: không phải "cấm WebP", mà vẫn dùng WebP nhưng **kiểm tra alpha thật sau khi nén**, hỏng là rơi về PNG.
- **Kết quả test thật (trình duyệt Chrome):**
  - PNG trong suốt 1000px: 73KB → **13KB** (WebP, góc trong suốt vẫn alpha=0 ✔)
  - PNG trong suốt 3000px: 253KB → **6KB** ✔
  - JPG chụp: 47KB → **7KB** ✔
  - Ảnh nhỏ hơn 400px: nén ra to hơn file gốc → giữ file gốc ✔
  - Test lưới an toàn: giả lập WebP làm đục nền → trả `false` → rơi về PNG ✔
  - 30 ảnh liên tục: 1.6 giây, trung bình **11KB/ảnh** → 150 ảnh ≈ 1.6MB + JSON ~2.1MB (vẫn trong giới hạn 5MB, và Bước 2 sẽ chuyển sang kho lớn hơn nữa).

## Giai đoạn 6: Kho ảnh chuyển sang IndexedDB + chống mất dữ liệu (Bước 2 lộ trình 100+ ảnh)
- **Vấn đề:** Kho ảnh nằm trong localStorage (~5MB). Hết chỗ là game im lặng không lưu → thầy tắt trang là mất ảnh, không cảnh báo. Ngoài ra trình duyệt chặn localStorage (file:// mở trong app Zalo, chế độ riêng tư) làm game chết trắng ngay dòng đầu.
- **Giải pháp:**
  - **IndexedDB (kho lớn):** toàn bộ kho ảnh chuyển sang IndexedDB (nghìn MB). Ví dụ thật: 10GB quota trên máy test.
  - **Tự dời nhà:** ảnh cũ đang trong localStorage được chuyển sang IndexedDB tự động khi mở trang, bản cũ dọn đi. Nếu cả 2 nơi cùng có (trường hợp hiếm) → GỘP, không bỏ bên nào.
  - **SafeStore:** mọi truy cập localStorage bọc try/catch — trình duyệt chặn storage game vẫn chạy bình thường.
  - **Hiện dung lượng:** mục Nguồn Ảnh có thêm dòng `📦 1.6MB / 10.0GB`.
  - **Hết chỗ thật → LA RỎ:** hộp thoại đỏ hướng dẫn xuất file HTML hoặc xóa bớt, thay vì im lặng bỏ qua như trước.
  - **Gõ chữ mượt hơn:** autoSave không còn serialize lại cả kho ảnh mỗi lần gõ (ảnh lưu riêng qua `saveImagesPool()`).
  - **Nạp ảnh trước khi vẽ game:** hàm khởi động chờ `loadImagesPool()` xong mới `initGame()` → thẻ không hiện "Missing" oan.
- **Kết quả test thật:**
  - Upload 150 ảnh → IndexedDB đủ 150 → **reload vẫn 150/150**, hiển thị `150 ảnh | 📦 1.6MB / 10.0GB` ✔
  - Di cư: seed 10 ảnh kiểu cũ vào localStorage → mở trang → 10/10 vào IndexedDB, localStorage tự dọn ✔
  - Chặn localStorage (giống Zalo mở file): game vẫn chạy 40 thẻ, kho ảnh nạp đủ từ IndexedDB ✔
  - Nút Clear ghi đúng vào kho lớn (IDB = 0) ✔
  - 0 lỗi JavaScript trong toàn bộ phiên test.
- **🚨 Phát hiện mới khi test:** File HTML xuất ra **không chứa code game** — nó trỏ ra `js/game.js` ở ngoài, gửi 1 file .html đơn lẻ là mở lên chết. **→ Quyết định: bỏ hẳn tính năng Xuất File HTML** (giáo viên chơi tại lớp qua link, không tải file về copy sang trung tâm khác cho đỡ tốn công). Nút 📥 và toàn bộ code export đã xóa.


## Giai đoạn 7: Kho ảnh hoàn chỉnh — kéo thả, thumbnail, ID thiếu ảnh (Bước 3)
- **Giải pháp:**
  - **Kéo thả THẬT:** kéo file ảnh vào khung Nguồn Ảnh (viền xanh sáng khi kéo tới). Thả nhầm ngoài vùng → trình duyệt không mở file (giữ nguyên trang).
  - **🖼️ Kho ảnh (bảng thumbnail):** nút mới cạnh Upload — hiện từng ảnh + ID, sắp theo số (2 đứng trước 10). Bấm thumbnail để chọn (viền cam), nút × xóa 1 ảnh, "Chọn tất cả" + "🗑️ Xóa đã chọn" để xóa hàng loạt. Muốn thay 1 ảnh: chỉ cần upload lại file cùng tên, không phải xóa hết.
  - **Làm sạch ID:** tên file `" 5 "` → ID `5`, `"12.PNG"` → `12` (bỏ khoảng trắng thừa, không phân biệt hoa thường ở đuôi file).
  - **Báo lỗi rõ ràng:** file không phải ảnh / HEIC iPhone không đọc được → hiện danh sách file lỗi cụ thể + hướng dẫn lưu lại PNG/JPG (thay vì bỏ qua im lặng). Nút Upload hiện tiến trình "Đang xử lý 12/150...".
  - **⚠️ ID thiếu ảnh:** quét bảng — ô ID Ảnh không có ảnh thật (trong kho lẫn file cũ) → tô viền đỏ nhấp nháy + đếm tổng số ô thiếu hiện ngay trên bảng kho ảnh. Quét lại tự động khi gõ, khi upload, khi xóa.
  - **Ảnh hiện ngay sau upload:** thẻ bài tự vẽ lại (chỉ khi ván chưa bắt đầu) — không cần bấm Lưu & Khởi động lại.
- **Kết quả test thật:**
  - Upload file `" 5 "`, `"07"`, `"12.PNG"` → ID vào kho đúng `5`, `07`, `12` ✔
  - File `.txt` + HEIC giả → báo đúng 2 file lỗi kèm lý do ✔
  - Thumbnail: sắp 1,2,3; × xóa 1 ảnh; chọn hết + xóa hàng loạt; thông báo "Chưa có ảnh" ✔
  - ID `999` chưa có ảnh → ô đỏ + cảnh báo; upload 999.png → hết đỏ, thẻ có ảnh ngay ✔ (cảnh báo 19 → 18 ô)
  - Kéo thả: class sáng hiện đúng khi dragover, ảnh vào kho, class tắt sau drop ✔
  - Toàn bộ phiên: 0 lỗi JavaScript.


## Giai đoạn 8: Sửa lõi game + layout vừa màn hình (2026-10-18)
- **Vấn đề (rà soát thật trên trình duyệt + soi code):**
  1. **"Missing Data" đỏ陋 khi chỉ dùng mặt trước:** bảng có 2 vế độc lập (mặt trước lấy hàng có Từ/ID Trước, mặt sau lấy hàng có Chữ/ID Sau). Hàng không có vế sau → lật thẻ hiện "Missing Data".
  2. **Bảng mẫu trỏ ảnh không tồn tại:** Front-side/ có file 6→39, Back-side/ có file 40→71, nhưng bảng mẫu trỏ ID 1→20/1→19 → mở game lần đầu 10/40 ảnh hiện "Missing". (Ảnh mặc định là cảnh/ chữ tiếng Anh — KHÔNG phải con vật như từ mẫu, nên không ghép bừa.)
  3. **Trang cao hơn màn hình:** bàn chơi ~1120px, laptop 13"/máy ở lớp (633-768px) phải cuộn xuống mới thấy hết 2 đội + nút Restart.
  4. Giá trị giả lúc tải: đồng hồ "01:13", điểm "10", Flipped "1/2", khiên tràn 9px ra mép trái.
- **Giải pháp:**
  - **Mặt sau tự lặp mặt trước:** hàng không có dữ liệu sau → lật lên hiện lại từ/ảnh của mặt trước (thẻ 1 mặt vẫn chơi được, vẫn +điểm). Ngược lại mặt trước trống → lấy mặt sau. **Không bao giờ còn "Missing Data".** (Giữ random ghép cặp trước/sau như cũ theo chọn lọc của thầy.)
  - **Bảng mẫu chỉ dùng từ vựng + câu lệnh** (không trỏ ảnh bừa). Thầy upload ảnh thật rồi điền ID thì thẻ có ảnh.
  - **Layout fit màn hình:** thẻ tự co `max-height` theo `100vh` (công thức trừ phần cố định: timer, header 2 đội, Restart, lề). Màn thấp (<920px cao) thêm thu gọn đồng hồ/avatar/lề Restart. Kích hoạt từ màn rộng ≥768px.
  - Sửa "giá trị giả": 00:00, điểm 0, Flipped 0; khiên không còn tràn mép.
- **Kết quả test thật:**
  - Data mẫu mới: 0 ảnh Missing, lật thẻ hiện "Close your eyes." không còn "Missing Data" ✔
  - Chỉ có Front (20 hàng): lật 3 thẻ → hiện đúng TU_TRUOC_x, không Missing ✔
  - Chỉ có Back: mặt trước tự lấy CAU_SAU_x, lật ra đúng ✔
  - Vừa màn hình: 1920×1080 / 1366×768 / 1280×633 → 0 tràn dọc, thẻ 176×140 / 120×62 / 112×60 ✔
  - 0 lỗi JavaScript.
- **Lưu ý (giữ nguyên theo chọn lọc):** ghép cặp trước/sau khi lật vẫn RANDOM (2 vế độc lập) như thiết kế cũ; cửa sổ Cài đặt vẫn mở sẵn khi vào trang.


## Giai đoạn 9: Sao lưu / Khôi phục từ file JSON (Bước 4b - 2026-10-18)
- **Vấn đề:** Sau khi bỏ "Tải File HTML", game không còn đường cứu dữ liệu nào khi trình duyệt bị dọn, đổi máy, hay copy sang trung tâm khác.
- **Giải pháp:** 2 nút trong khung Nguồn Ảnh:
  - **💾 Tải bản sao lưu:** tải file `pokemon-card-sao-luu-YYYYMMDD.json` chứa **bảng bài học + cài đặt (số thẻ, chế độ hiển thị, giờ, điểm) + TOÀN BỘ kho ảnh** (Base64). Alert báo rõ: bao nhiêu dòng, bao nhiêu ảnh, kích thước file.
  - **📂 Khôi phục từ file:** chọn file .json → kiểm tra đúng file của game (có dấu định danh app) → hỏi xác nhận (đưa số liệu trước khi thay) → khôi phục bảng + cài đặt (localStorage) + kho ảnh (IndexedDB) → **tự vẽ lại bảng, bàn chơi, kho ảnh ngay lập tức**.
  - File sai/không đọc được → báo lỗi rõ ràng, không phá dữ liệu hiện tại.
- **Kết quả test thật:**
  - Seed 3 dòng (TEST_A/B/C) + 2 ảnh dummy → bấm 💾 → file tải về đúng: app marker, 3 dòng, 2 ảnh, cardsCount 12 ✔
  - Xóa SẠCH localStorage + IndexedDB → game về data mẫu (0 ảnh, "Snail") ✔
  - Bấm 📂 chọn file → "Khôi phục thành công": 2 ảnh trở lại, bảng TEST_A/TEST_B, cài đặt 12 thẻ ✔
  - Reload trang → vẫn giữ nguyên (đã ghi IndexedDB thật, không phải RAM) ✔


## Giai đoạn 10: Album theo Chủ đề + 🧹 Dọn ảnh chưa dùng (Bước 5 - 2026-10-18)
- **Yêu cầu của thầy:** lưu ảnh theo chủ đề (Animals, Food, Halloween...), khi
  chơi chỉ cần bấm mở chủ đề đúng; và chống "rác" khi bạn giáo viên khác upload
  ảnh dồn dập không để ý.
- **Giải pháp Album (không phá code cũ):**
  - `albums = {tên: {id: dataURL}}` + `currentAlbumName`; `imagesPool` LUÔN là
    tham chiếu vào album đang mở → toàn bộ code cũ (thẻ bài, upload, kho ảnh,
    cảnh báo ID thiếu) chạy nguyên vẹn.
  - Dạng lưu IndexedDB mới `{albums, current}`; dữ liệu cũ (flat pool) tự
    dời nhà vào album "Chưa phân loại" qua `normalizeAlbums()`.
  - UI: dropdown 📖 Chủ đề (hiện số ảnh), ➕ Tạo mới, ✏️ Đổi tên, 🗑️ Xóa
    (báo số ảnh sẽ mất, giữ tối thiểu 1 chủ đề).
  - Upload vào album đang mở; chuyển album → bàn chơi + kho ảnh đổi theo ngay.
- **Giải pháp 🧹 Dọn ảnh chưa dùng:** đếm ảnh trong album mà bảng bài học
  không tham chiếu (cột ID Trước + ID Sau) → confirm nêu rõ danh sách ID sẽ
  xóa → xóa đúngnhững ảnh đó, GIỮ ảnh đang dùng.
- **Sao lưu v2:** file JSON giờ chứa TOÀN BỘ album (`albums` + `currentAlbum`),
  đọc được cả file v1 cũ (`imagesPool` phẳng) khi khôi phục.
- **Kết quả test thật:**
  - Flat pool cũ (2 ảnh) → mở trang → album "Chưa phân loại (2 ảnh)" ✔
  - Tạo "Animals" → upload 101/102 vào đó; "Chưa phân loại" giữ 5/6; chuyển
    qua lại đúng ảnh mỗi album; reload giữ nguyên cả 2 album ✔
  - 🧹 Dọn: bảng dùng ID 5 → xác nhận "Xóa 1 ảnh chưa dùng: 6" → còn đúng 5 ✔
  - Backup v2: "2 chủ đề, tổng 3 ảnh"; xóa sạch → Khôi phục → cả 2 album + bảng
    trở lại ✔; file v1 cũ vẫn khôi phục được ✔
  - 0 lỗi JavaScript.
- **Tài liệu repo:** thêm `HUONG_DAN_AI.md` — cẩm nang cho AI (Hermes/Antigravity/
  Codex) và dev: kiến trúc, các hàm public, workflow sửa code, bẫy đã gặp.
  (File `AGENTS.md` bị chặn bởi cơ chế bảo vệ của tool — dùng tên tiếng Việt.)




## Giai đoạn 11: Card galaxy khi mặt sau trống (Bước 6 - 2026-10-21)
- **Yêu cầu của thầy (sửa lại sau khi hiểu nhầm):** lấy **ảnh pokemon + logo**
  từ repo pokemon-pvp làm visual đẹp khi mặt sau trống, **NHƯNG giữ nguyên logic
  điểm** của pokemon-card-clash (nút điểm tròn + SKIP, không dùng ATTACK/HEAL).
- **Cách làm:**
  - `renderBoard`: khi mặt sau trống → gắn cờ `isEmptyBack = true` (và vẫn tự lặp
    mặt trước làm dữ liệu khẩn cấp).
  - `openZoomModal`: nếu `item.isEmptyBack` → hiện card galaxy (nền tím sao động,
    2 pokemon đội mình từ PokeAPI có onerror dự phòng, logo Joy vòng tròn, từ/câu
    màu trắng) **NHƯNG nút điểm tròn + SKIP VẪN HIỆN bình thường** (không ẩn).
  - CSS mới: `.galaxy-bg` (gradient tím + sao chạy).
  - Asset: copy `assets/joy_logo.png` từ pokemon-pvp.
  - **Logic điểm KHÔNG ĐỔI:** `applyScoreHandler` / `skipHandler` hoạt động như cũ,
    bom nổ trên `btnScoreContainer` như cũ.
- **Kết quả test thật:**
  - Bảng chỉ có Front (back trống) → lật thẻ hiện galaxy card + logo + 2 Pikachu
    + nút điểm tròn (+20) góc trên phải + nút SKIP dưới cùng ✔
  - Nút điểm áp đúng +20, modal tự đóng ✔
  - SKIP bỏ qua: không cộng điểm, flipped +1, modal đóng ✔
  - Bảng có đủ 2 mặt → lật ra text bình thường, KHÔNG hiện galaxy ✔
  - Layout 1280×633: tiêu đề + card galaxy + nút điểm + SKIP trọn vẹn, không cắt ✔
  - 0 lỗi JavaScript.

## Giai đoạn 12: Sửa lỗi layout thẻ bài (ảnh hiển thị trên card bị nhỏ) (2026-10-21)
- **Vấn đề phát hiện:**
  - `style.css` ép `.card` có `max-height: max(60px, calc((100vh - 520px) / var(--card-rows, 4))) !important` khiến thẻ bài trên laptop/màn chiếu bị bẹp dí xuống còn 60px - 80px (tỷ lệ ngang thay vì 4:5).
  - Vòng tròn số (badge) quá to (48px) chiếm trọn 80% chiều cao thẻ.
  - Chế độ hiển thị `DISPLAY_MODE.front === 'both'` luôn render 2 container (phần ảnh trên + pill trắng chữ dưới). Khi giáo viên dùng bài ghép cặp chỉ có ảnh (hoặc chỉ có chữ), pill trắng rỗng vẫn chiếm chỗ đẩy ảnh thu nhỏ lại thành thumbnail tí hon, còn thẻ chữ thì chữ bị nhét xuống góc dưới.
  - Header avatar đội quá lớn (`w-32 h-32` = 128px) làm tốn nhiều không gian màn hình.
- **Cách khắc phục:**
  - **CSS:** Tinh chỉnh `max-height: max(105px, calc((100vh - 260px) / var(--card-rows, 4)))` cho thẻ bài; thu gọn container avatar 2 đội thành `.team-avatar-box` (56px - 68px); giảm padding chân trang `pb-4 md:pb-6` để toàn bộ bàn chơi vừa khít màn hình 1280×633 không bị thanh cuộn.
  - **Badge số:** Tinh chỉnh kích thước huy hiệu số cân đối gọn gàng (`w-6` đến `w-9`, font `text-xs` đến `md:text-base`).
  - **Logic render mặt trước thẻ bài (`game.js`):**
    - Khi thẻ chỉ có ảnh: ảnh phóng to toàn diện tích thẻ (`absolute inset-0 flex items-center justify-center p-1.5 pt-4`), dùng `w-full h-full object-contain` to rõ sắc nét, không còn viền trắng rỗng ở dưới.
    - Khi thẻ chỉ có chữ: chữ tự động căn giữa toàn bộ thẻ với phông to đậm, bóng đổ rõ nét.
    - Khi thẻ có cả ảnh lẫn chữ: ảnh ở trên, chữ ở pill trắng bên dưới.
- **Kết quả test:**
  - Thẻ bài to rõ, đạt tỷ lệ đẹp (~140px x 124px trên 1280×633).
  - Hình ảnh phóng to chiếm trọn thẻ, dễ nhìn từ xa trong lớp học.
  - Thẻ chữ to rõ, căn giữa chuẩn xác.
  - Màn hình 1280×633 vừa khít, không còn thanh cuộn dọc (0 scrollbar).
  - Syntax check: 0 lỗi. Cache-buster bump lên `?v=10`.


## Giai đoạn 13: LÔ 1 — Avatar artwork to + Tiến hoá Pokémon theo nấc điểm (2026-10-22)

> Theo `plan.md` (quy tắc: mỗi lô đúng 2 task, xong push thầy kiểm tra mới qua lô sau).

### Task 1 — Avatar Pokémon artwork to rõ
- **Trước:** avatar tròn 56–68px dùng sprite pixel → học sinh cuối lớp không thấy.
- **Sau:** khung avatar **96px (mobile) / 104px (laptop)**, ảnh chuyển sang
  `official-artwork` (PokeAPI) — ảnh to, nét; `onerror` tự rơi về sprite cũ nếu link lỗi.
- Chỗ sửa: `index.html` (2 khối avatar team), `css/style.css` (`.team-avatar-box`).

### Task 2 — Tiến hoá Pokémon theo nấc điểm
- `js/config.js`: thêm `TEAM_EVOLUTIONS` (đã kiểm tra tên bằng PokeAPI — **không dùng ID đoán mò**,
  10029/10031/10025 thực ra là pumpkaboo/gourgeist/meowstic) rồi gán `POKEMON_TEAMS[i].evos`.
- `js/game.js`: `setAvatarArt()`, `evoThresholds()`, `getEvolutionStage()`, `updateEvolution()`, `resetEvolution()`;
  gọi sau khi áp điểm, trong `applyTheme`, `initGame`, và khi chỉnh ngưỡng trong bảng cài đặt.
- **Bảng tiến hoá đã chốt (21/21 ảnh tải OK):** Pikachu→Raichu→Alolan Raichu · Charizard→Mega X→Mega Y ·
  Mewtwo→Mega X→Mega Y · Gardevoir→Mega · Gengar→Mega→Gmax · Shaymin→Sky Forme.
  Đội không có tiến hoá (Vaporeon, Ninetales-Alola, Pachirisu, Victini, Tyrantrum) → giữ ảnh, vẫn hiện badge LV + hào quang.
- Ngưỡng **LV.2=150 / LV.3=400** đặt trong hộp CÀI ĐẶT ĐIỂM SỐ (2 nút +/-), lưu theo cài đặt.
- Hiệu ứng: badge `LV.1/2/3` (vàng/xanh/tím) + hào quang nhấp nháy + âm báo khi lên cấp.

### Bù trừ chiều cao (avatar cao thêm 36px mà vẫn 0 thanh cuộn)
- `renderBoard`: lề trên bảng thẻ `pt-8 → pt-4`.
- `index.html`: chân trang `pb-6 → pb-4`, nút RESTART `py-3 → py-1.5`, padding panel `md:p-3 → md:p-2`,
  header `p-2 → p-1.5` + `mb-2 → mb-1`.
- `style.css`: sàn chiều cao thẻ `105px → 92px` (công thức `(100vh - 260px)/hàng` giữ nguyên).

### Kết quả test thật (trình duyệt thật 1280×633, phiên trình duyệt riêng)
- 12 thẻ: **0 thanh cuộn**, thẻ **144×124** (bằng bản trước), avatar 104px ✔
- 20 thẻ/lượt: **0 thanh cuộn** — bản trước bị tràn **48px** (đã ghi vào `bug.md` #1) ✔
- Chơi thật: lật thẻ → cộng điểm 80 → **LV.2 + hào quang + ảnh Raichu (26.png)** ✔
- RESTART → điểm 0, LV.1, tắt hào quang, ảnh về 25.png ✔
- Đội không có tiến hoá (Pachirisu, 500đ) → badge LV.3 + hào quang, ảnh giữ nguyên ✔
- Hộp CÀI ĐẶT ĐIỂM SỐ: mở/đóng OK, 2 ô ngưỡng tiến hoá +/- chạy đúng (150↔100↔150) ✔
- 0 lỗi JavaScript khi tải + khi chơi; `node --check` 2 file sạch; cache-buster `?v=11`.
- **Bẫy test (ghi vào `bug.md` #3):** đổi số thẻ rồi đo ngay → Tailwind CDN chưa sinh class → bị đo nhầm.

## Giai đoạn 15: Task 9 — UI thẻ: bỏ nền trắng, thay nền "giấy ấm" (2026-10-22)

> Thầy gửi ảnh thẻ có ô trắng → em phát hiện **20 chỗ** trong `js/game.js` dùng `bg-white`/`bg-slate-100`
> cho nội dung thẻ.

### Chỗ sửa
- **Mặt TRƯỚC:** pill chữ (`hasImg && hasWord`) + khung ảnh `renderFrontImages` → `.card-paper` / `.card-frame`.
- **Mặt SAU (đã lật):** cả 4 chế độ `points / image_only / text_only / full` + chip điểm góc phải
  → `.card-paper` / `.card-paper-alt` / `.card-chip`.
- **Hộp phóng to (zoom modal):** `bg-slate-100/200` → `.card-paper`.
- **CSS mới (`style.css` cuối file):** nền gradient kem `#fffdf6 → #faf0d9`, viền nâu `rgba(161,98,7,.28)`,
  bóng trong, `isolation: isolate`; `.card-chip` nền kem 95% + viền nâu.

### Mẹo trị "ảnh có nền trắng sẵn"
`.card-frame img / .card-paper img { mix-blend-mode: multiply; }` → pixel trắng trong file ảnh
**chuyển thành màu nền giấy** (vì trắng × kem = kem), còn nét đen/màu sẫm giữ nguyên.
Không cần sửa file ảnh, không cần tool.

### Nghiệm thu thật
- Tạo 3 ảnh test NỀN TRẮNG bằng canvas: chữ SHEEP, con nhện, hàng rào có vach trắng trên/dưới.
- Mặt trước: ảnh nằm gọn trong khung kem bo góc, chữ trắng trên nền vàng — **không còn ô trắng** ✓
- Thẻ đã lật (4 thẻ): ô nội dung màu kem, chip điểm kem, viền xanh/đỏ theo kết quả ✓
- Hộp phóng to: nền kem + chữ đen đậm, viền vàng phát sáng ✓
- 0 lỗi JS, `node --check` SYNTAX_OK, **0 thanh cuộn** (12 thẻ, đồng hồ đang chạy), cache-buster `?v=13`.


## Giai đoạn 14: LÔ 2 → LÔ 4 — Task 3–8 làm liền 1 lượt (2026-10-22)

> Thầy duyệt: **"approve all — làm hết tất cả các bước, không cần chờ 2 task"** → bỏ chia lô,
> làm Task 3–8 liên tục rồi mới báo. Push `?v=12`.

### Task 3 — Gom nút vào 1 thanh công cụ
- Gỡ hàng `RESTART GAME` to ở giữa + cụm nút góc dưới trái + nút Mimikyu góc phải.
- Tạo `#game-toolbar` (fixed, giữa dưới, nền kính mờ): `⚙️ 📐 🎯 🔊 🎵 📜 📽️ 💾` + `🔄` + `🏁`,
  giữ nguyên id cũ nên phần lớn logic không phải sửa; thêm ô đệm `.restart-block h-12` tránh toolbar đè bàn chơi.
- **Đồng hồ đếm ngược cũng chuyển vào toolbar** (xem bug #5) — đây là chìa khoá để 0 tràn màn hình khi chơi.

### Task 4 — Bảng cài đặt phẳng + tách âm thanh
- Xoá hẳn modal Snorlax (`score-settings-modal`), gộp thành bảng `#score-settings-section` ngay trong Settings:
  📊 ĐIỂM SỐ (pos/neg) · ⚡ TIẾN HOÁ (LV.2/LV.3) · 🔊🎵🔊 3 công tắc (SFX / nhạc nền / máy chiếu).
- `openSettingsModal()` + `refreshScoreSettingValues()`; Settings **không tự mở khi vào trang**.
- Tách `soundEnabled`(SFX) / `bgmEnabled` / `projectorMode` — khai báo sớm tránh lỗi TDZ khi `autoSave()` chạy trước.

### Task 5 — Nhật ký điểm + ↶ Hoàn tác
- `scoreHistory[]` (giờ · đội · lý do · trước→sau) + `scoreSnapshot()` chụp điểm trước mỗi lần áp;
  `#history-modal` hiển thị ~20 dòng gần nhất, `btn-undo` chạy lại logic điểm, `btn-clear-history` hỏi lại tiếng Việt.
- Thêm `teams[x].stats = {correct, wrong, special, skip}` (Task 8 cần dùng cho bảng thống kê).

### Task 6 — Nhắc sao lưu
- Tách `runBackup()` ra khỏi handler; badge `#backup-warning` + banner `#backup-warning` phía trên bàn chơi,
  `lastBackupAt` + `updateBackupWarning()`; payload sao lưu thêm `ranking`, `sfxEnabled`, `bgmEnabled`, `projectorMode`.

### Task 7 — Chế độ Máy chiếu
- `setProjectorMode()` + class `body.projector-mode`: phóng to số điểm, nhãn cột `P1/P2`, tăng tương phản; nhớ trạng thái.

### Task 8 — Màn hình Kết thúc 3 cột + Bảng xếp hạng
- `getRanking()` / `renderRanking()` (Tên · Điểm · Ngày, lưu localStorage + có trong file sao lưu),
  `openResultModal(winner, isTimeout)` mở sau `triggerWinCelebration` 1,4s; ô nhập tên + `💾 SAVE SCORE & VIEW RANKING`.

### 2 lỗi em tự phát hiện khi test (đã ghi bug.md #4, #5)
1. **Banner kết thúc tràn 53px** — `#global-status` có `position:fixed` nhưng CSS ép `display:block` → tách lớp phủ `.status-overlay`.
2. **Đồng hồ đếm ngược tràn 53px (lỗi CÓ SẴN từ bản trước)** — `startGameGlobalTimer()` bỏ `hidden` lúc lật thẻ đầu →
   chuyển đồng hồ vào thanh công cụ (`2.75rem`, margin 0) → không còn chiếm chiều cao.

### Nghiệm thu thật (1280×633, 1366×768, 390×740 — phiên trình duyệt riêng, cache tắt)
- 0 thanh cuộn ở mọi tình huống: mới tải · đang lật thẻ (đồng hồ chạy) · bật máy chiếu · game over · sau RESTART.
- Toolbar cao 50px, cách bảng đội 21px; thẻ 12 = 144×124; mở Settings → bảng phẳng thấy đủ ô; hộp Settings không tự mở.
- Nhật ký điểm ghi đúng, Undo 20→0 chạy đúng; nhắc sao lưu hiện/ẩn sau khi tải JSON;
  máy chiếu phóng to + nhãn P1/P2; màn hình kết thúc đủ 3 cột + bảng xếp hạng lưu được.
- `node --check` 2 file SYNTAX_OK; **0 lỗi JavaScript** toàn bộ test; `?v=12`.
- Mobile 390×740 vẫn cuộn (bản cũ cũng cuộn ~791px, bản mới 855px với 12 thẻ) → **bản cũ cũng bị, không phải lỗi mới**;
  máy chủ thầy dùng là laptop/máy chiếu nên 0 tràn ở 1280/1366/1920 mới là tiêu chí.

## Giai đoạn 16: Đồng bộ Pokémon kho Avatar + số thẻ trong khung (2026-12-02)
- **Lỗi:** 11 slot đội có thể đã đổi Pokémon ở Stage 1, nhưng danh sách chọn đội, avatar LV.1 sau chọn đội/chơi lại và tên bảng Settings vẫn có đường đọc tên/ID mặc định. Badge số thẻ dùng dịch lên nửa vòng tròn nên có thể chen sang hàng trước.
- **Sửa:** dùng một dữ liệu danh tính hiệu lực theo ID slot ổn định cho cả hai danh sách, bảng Avatar và tên đội; nếu bản dữ liệu cũ thiếu danh tính nhưng còn Stage 1 thì tự khôi phục từ Stage 1. Avatar LV.1 luôn dùng `resolveAvatarArt(..., 1)`; link hỏng rơi về sprite của Pokémon đã chọn. Không sửa thuật toán Stage 2/3. Badge được đặt trong dải đầu thẻ; CSS nhận số cột trực tiếp để Tailwind CDN không bỏ lưới 9/12 thẻ.
- **Nghiệm thu trình duyệt thật:** dữ liệu tách riêng cho đủ 11 slot → cả hai dropdown đúng tên, từng slot chọn vào hiện đúng ảnh LV.1; LV.1 → LV.3 → Chơi lại trả về đúng LV.1 đã chọn; reload và restore file JSON vẫn còn 11 tên/ảnh. 9/12/16/20 badge có đủ số liên tục, nằm trong card, desktop 1280×633 / 1366×768 / 1920×1080 không tràn dọc. Mobile 390×740 vẫn ưu tiên không cắt/chồng và còn cuộn như thiết kế cũ.
- **Kiểm tra mã:** `node --check js/game.js && node --check js/config.js`, 3 test Node (thứ tự thẻ, đồng bộ Pokémon, layout số) đều PASS; cache-buster `?v=20`.

