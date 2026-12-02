# Galaxy Pokémon Sync & Background Music Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Hình Pokémon trong nền thẻ phóng to đúng với đội đã tùy chỉnh; nút loa cho chọn chỉ âm thanh game hoặc âm thanh game kèm bản nhạc anh gửi.

**Architecture:** Dùng chung bộ đọc ảnh Pokémon hiệu lực hiện có cho nền galaxy, không dùng ID slot làm ID loài. Thêm một HTMLAudioElement phát MP3 lặp lại, điều khiển chung với trạng thái âm thanh đã lưu, thay phần giai điệu tổng hợp khi bật BGM.

**Tech Stack:** Vanilla JavaScript, HTML, CSS, HTMLAudioElement, Node tests và browser verification.

---

## Trạng thái và bằng chứng
- Planning only. Chưa sửa code, copy asset, commit, push hay deploy.
- Local HEAD: `66bc4d4` (fix: đồng bộ Pokémon Stage 1 và số thẻ). Cần kiểm tra lại HEAD/remote trước khi triển khai; không áp lại bản sửa cũ.
- Lỗi anh xác nhận: đội đã đổi Pokémon nhưng click thẻ thì Pokémon trang trí nền vẫn là loài mặc định.
- Đường hiển thị đã đọc: `js/game.js:1608–1624`, nhánh `item.isEmptyBack` trong modal, lấy `team.config.id` để ghép URL PokeAPI. Đây là đường đọc riêng còn dùng ID slot, thay vì ảnh hiệu lực của đội.
- Âm thanh hiện có: `js/game.js:789–844` phát MELODIES tổng hợp bằng Web Audio; `:942–1005` có hai công tắc loa/nhạc và checkbox Settings; lưu `sfxEnabled`/`bgmEnabled` trong save/restore.
- File anh gửi là nhạc MP3 88.44 giây. ffprobe đọc metadata: Littleroot Town — Go Ichinose, Pokémon Ruby & Sapphire Super Music Collection. Không phải bản ghi lời nói.
- Source asset: `/home/ubuntu/.hermes/cache/documents/native-inputs/d2e14292f0f874bfe2e3d0d5f3d8fa224ed19bbfda29f4017770b818cc5d193a/audio_ce23b6330505.mp3`.

## Quyết định và phạm vi
- Giữ layout, điểm, timer, input, ảnh bài học và tiến hóa đang chạy đúng.
- Hai ảnh Pokémon hai bên logo Joy cùng lấy ảnh hiệu lực của chính đội mở thẻ; không đổi logo hay nền sao. Đề xuất theo stage đang mở để thống nhất avatar sân; LV.1 phải là Pokémon gốc tùy chỉnh, chơi lại trở về LV.1 tùy chỉnh.
- Nút loa mở lựa chọn rõ chữ (UI English): `Game sounds only`, `Game sounds + music`; giữ khả năng `Mute all` bằng lựa chọn phụ để không mất chức năng tắt tiếng.
- BGM chính là file anh gửi, lặp lại khi bật. Không chạy đồng thời MELODIES cũ. Không thêm dịch vụ hoặc phí.
- Nút nhạc cũ không được tiếp tục là nguồn trạng thái độc lập mâu thuẫn với menu loa: bỏ khỏi toolbar hoặc chuyển thành cùng trạng thái sau khi duyệt. Settings vẫn giữ điều khiển âm thanh và đồng bộ menu; không xóa Settings.
- Trạng thái cũ chỉ BGM vẫn được đọc và thể hiện trung thực; không tự bật SFX khi tải dữ liệu cũ. Chỉ chuẩn hóa khi người dùng chọn một chế độ mới.

### Task 1: Kiểm thử thất bại cho nền Pokémon
**Files:** Inspect/modify `js/game.js`; create `tests/galaxy-pokemon-sync.test.js`.
1. Đọc helper danh tính/ảnh/stage hiện tại và test đã có trong `tests/`; chọn đúng API hiệu lực, không tạo bộ dữ liệu đội thứ hai.
2. Viết test hành vi mở thẻ back trống: slot Pikachu đã đổi Bellsprout phải có cả hai ảnh Bellsprout, không URL ID 25; cả team1/team2 và slot chưa chọn cũng được phủ.
3. Thêm test LV.1 → LV.2 → LV.3 → chơi lại → LV.1; giữ điểm/lượt khi chỉ refresh hiển thị. Chạy test và xác nhận fail đúng nhánh còn dùng config.id.

### Task 2: Sửa đường dựng galaxy
**Files:** Modify `js/game.js`.
1. Thay `pokeId = team.config.id` và URL mặc định bằng resolver ảnh hiệu lực sẵn có; cùng stage với avatar đội. Dùng màu hiệu lực của đội.
2. Hỗ trợ cả URL và ảnh upload. Nếu ảnh lỗi, fallback đúng Pokémon đã chọn; nếu không xác định được loài thì placeholder trung tính, không trở về loài mặc định sai.
3. Nếu Settings có thể đổi khi modal đang mở, refresh riêng ảnh modal mà không mở lại thẻ hoặc nhân đôi timer/listener.
4. Chạy test Task 1 đến pass; xác nhận thẻ có ảnh bài học vẫn ưu tiên ảnh bài học.

### Task 3: Tích hợp bản nhạc và chế độ loa
**Files:** Create `assets/audio/littleroot-town.mp3`; modify `js/game.js`, `index.html`, `css/style.css`; create `tests/audio-modes.test.js`.
1. Viết test thất bại cho các chế độ: SFX-only = true/false; SFX+BGM = true/true; mute = false/false. Test đồng bộ Settings, save/restore và chuyển chế độ liên tục không phát chồng.
2. Copy MP3 gốc vào asset sau phê duyệt; không chuyển thành base64/localStorage. Dùng relative URL để GitHub Pages hoạt động.
3. Một Audio instance, loop=true, preload=none hoặc metadata; volume nền mặc định thấp hơn hiệu ứng. Dừng scheduler nhạc cũ khi dùng BGM mới.
4. Bấm loa mở menu; chọn chế độ là thao tác người dùng mở khóa audio. Cập nhật icon/nhãn/aria và lưu lựa chọn. Menu đóng khi chọn hoặc bấm ngoài, dùng được bằng bàn phím.
5. Khi reload có BGM đã lưu, chỉ phát sau tương tác hợp lệ nếu trình duyệt chặn autoplay. Xử lý Promise play() bị từ chối, không báo đang phát khi lỗi; game vẫn chơi được nếu MP3 lỗi.
6. Tắt BGM/mute phải dừng ngay; bật lại không tạo thêm instance; chơi lại không khởi tạo nhạc chồng. SFX-only không tải/phát nhạc ngoài ý muốn.
7. Chạy test đến pass; nghe thật bản MP3 trên browser, kiểm tra vòng lặp và SFX khi nhạc đang chạy.

### Task 4: Nghiệm thu và phát hành sau duyệt
**Files:** `bug.md`, `plan.md`, `TASKS.md`, `index.html` cache-busters; `process.md` nếu tồn tại.
1. `node --check js/game.js` và `node --check js/config.js`; chạy toàn bộ tests hiện có cùng hai test mới từ thư mục repo. Chỉ dùng command test cụ thể sau khi xác nhận runner/file hiện có.
2. Browser: cả hai đội, cả 11 slot, chọn slot đã tùy chỉnh, mở thẻ back trống, tiến hóa, chơi lại, reload, backup/restore. Đảm bảo cả hai ảnh nền và avatar cùng Pokémon/stage, không reset dữ liệu.
3. Browser audio: hai lựa chọn chính + mute, Settings, reload, bật/tắt nhanh, lặp hết 88.44s; không phát MELODIES cũ đồng thời, không lỗi console. Kiểm tra toolbar trên desktop/mobile.
4. Ghi bug.md và tracker chỉ sau khi kiểm tra thật; không ghi đã sửa từ lúc chỉ có plan.
5. Bump 3 cache-busters, commit/push sau kiểm thử; xác nhận Pages trả code mới và MP3 HTTP 200, rồi gửi link và nhắc Ctrl+Shift+R.

## Rủi ro
- ID slot không phải ID Pokémon đã thay: tuyệt đối giữ ID slot làm khóa save, chỉ sửa cách đọc ảnh.
- Chặn autoplay là giới hạn browser; không hứa vừa mở trang là nhạc tự phát.
- File có metadata nhạc Pokémon có bản quyền: repo/Pages công khai sẽ làm MP3 truy cập công khai. Không khẳng định quyền sử dụng hoặc quyền phân phối; nếu anh không muốn công khai file này, cần dùng nhạc được phép chia sẻ thay thế trước phát hành.
- Đây là kế hoạch bổ sung cho phần vừa sửa, không triển khai lại layout số thẻ hoặc làm lại tiến hóa.
