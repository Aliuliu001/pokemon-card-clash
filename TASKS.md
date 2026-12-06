# Sửa Layout Chồng Chéo - Input Nhập Ảnh & Chủ Đề

## Mục tiêu
Sửa phần Input nhập ảnh, tạo chủ đề bị chồng chéo lên nhau trong giao diện Settings

## Danh sách công việc

- [x] **Task 1**: Đọc và phân tích code hiện tại phần `#image-pool-dropzone` (dòng 280-307)
- [x] **Task 2**: Sửa layout cho phần "Nguồn Ảnh" - tách header riêng, tránh chồng lên nút
- [x] **Task 3**: Sửa layout cho phần "Chủ đề Album" - tách thành row riêng với flex-wrap
- [x] **Task 4**: Sửa layout cho phần "Upload buttons" - tách thành row riêng
- [x] **Task 5**: Sửa spacing/margin giữa các sections
- [x] **Task 6**: Sửa phần controls (Rải Số, Điền Time, Xóa) - tách instruction riêng
- [x] **Task 7**: Bump version v13 → v14
- [x] **Task 8**: Push lên GitHub
- [x] **Task 9**: Nhắc anh hard-refresh

## Sửa Settings: vừa màn hình & gom phần điểm (anh duyệt 2026-10-24)

- [x] **Task 1**: Review lỗi tràn màn hình, khu vực ảnh và bảng Excel
- [x] **Task 2**: Chia popup thành tiêu đề / nội dung cuộn / nút Lưu-Hủy cố định
- [x] **Task 3**: Gom Điểm cộng, Điểm trừ, Tiến hoá và Âm thanh thành layout gọn
- [x] **Task 4**: Làm 5 ô cài đặt game tự xuống hàng, không cắt chữ
- [x] **Task 5**: Cho bảng Excel có khung riêng, luôn hiện được dữ liệu
- [x] **Task 6**: Test hiển thị và các nút cộng/trừ, lưu/hủy
- [x] **Task 7**: Tăng version CSS, push GitHub và kiểm tra trang online

## Ghi chú
- Layout hiện tại: flex-col md:flex-row gây chồng chéo khi quá nhiều elements
- Cần tách thành các sections độc lập với khoảng cách rõ ràng
- Không chạm vào phần logic ảnh Pokémon anh đang làm dở trong `js/config.js` và `js/game.js`.

## Avatar Pokémon: nạp, đổi và Stage an toàn (anh duyệt 2026-10-24)

- [x] **Task 1**: Check nguồn artwork PokeAPI và review logic hiện tại
- [x] **Task 2**: Làm bảng 11 đội hiện ảnh, tên, trạng thái và nút đầy đủ
- [x] **Task 3**: Đưa avatar tải từ máy vào kho IndexedDB riêng, có migration ảnh cũ
- [x] **Task 4**: Sửa Stage 1/2/3 — mở khoá thì giữ đến hết ván, reset về Stage 1
- [x] **Task 5**: Bổ sung chọn / tải / bỏ ảnh tự chọn / sao chép Stage
- [x] **Task 6**: Backup/restore gồm cả avatar tải lên
- [x] **Task 7**: Test bảng 11 đội, IndexedDB, điểm → Stage, reset về Stage 1
- [x] **Task 8**: Push lên GitHub và kiểm tra trang online (`5689e9a`).

## Avatar: tự điền Stage theo Pokémon chọn (anh yêu cầu 2026-10-24)

- [x] **Task 9**: Khi chọn Stage 1, tìm chuỗi tiến hoá thật và tự điền Stage 2/3
- [x] **Task 10**: Với Pokémon không có chuỗi thường / ảnh tự tải, tự dùng ảnh Stage 1 cho Stage sau
- [x] **Task 11**: Test Bellsprout → Weepinbell → Victreebel và push GitHub Pages.

## Tên/màu đội theo Avatar & chơi nhiều vòng (anh duyệt 2026-10-24)

- [x] **Task 12**: Stage 1 đổi tên đội và bảng màu theo hệ Pokémon (PokeAPI)
- [x] **Task 13**: 12 thẻ có lựa chọn 1 vòng hoặc 3 vòng học; giữ điểm/Stage giữa vòng
- [x] **Task 14**: Lưu cài đặt, backup/restore chế độ vòng; test trình duyệt
- [x] **Task 15**: Push GitHub và kiểm tra trang online (đang chuẩn bị đẩy bản hoàn tất).

## Số vòng học & thứ tự xuất hiện thẻ (anh duyệt 2026-11-06)

- [x] **Task 16**: Thêm lựa chọn 2 vòng học giữa 1 và 3 vòng.
- [x] **Task 17**: Thêm chọn `Ngẫu nhiên` hoặc `Theo thứ tự nhập`.
- [x] **Task 18**: Giữ nguyên cặp Mặt trước/Mặt sau của cùng dòng khi theo thứ tự; thiếu dòng thì lặp đúng thứ tự, không Missing Data.
- [x] **Task 19**: Lưu/khôi phục hai cài đặt mới qua bộ nhớ và file sao lưu; test trình duyệt thật.

## Đồng bộ Pokémon kho Avatar & số thẻ (anh duyệt 2026-12-02)

- [x] **Task 20**: Đọc lại plan, hòa giải bản mới nhất và tái hiện lỗi danh sách/ảnh LV.1.
- [x] **Task 21**: Đồng bộ tên/ảnh Stage 1 của đủ 11 slot; giữ nguyên Stage 2/3, hỗ trợ dữ liệu cũ và ảnh dự phòng đúng Pokémon.
- [x] **Task 22**: Đưa vòng số vào trong dải riêng của card; bảo đảm lưới 9/12/16/20 thẻ không mất cột.
- [x] **Task 23**: Test 11 slot qua chọn đội, LV.1→LV.3→chơi lại, tải lại, khôi phục bản sao; kiểm tra desktop/mobile và Pages.

## Galaxy Pokémon + nhạc nền (anh duyệt 2026-12-02)

- [x] **Task 24**: Hai Pokémon hai bên logo Joy lấy đúng ảnh Stage hiện tại của đội đang mở thẻ, gồm ảnh tự chọn/tải lên và tiến hoá.
- [x] **Task 25**: Gộp loa thành `Game sounds only` / `Game sounds + music` / `Mute all`; nhớ lựa chọn, giữ Settings đồng bộ và bỏ nút nhạc riêng.
- [x] **Task 26**: Đưa file MP3 Littleroot Town vào asset công khai, phát lặp một instance với âm lượng nền thấp hơn hiệu ứng.
- [x] **Task 27**: Test Node + trình duyệt: đổi Pikachu→Bellsprout, thẻ mặt sau trống, audio modes, cache-buster và Pages sau khi phát hành.

## Lô 4 mục đã duyệt (2026-12-02)

- [x] **Task 28**: Đổi nút 🎵 trên thanh công cụ thành bật/tắt nhạc nền trực tiếp; giữ SFX và BGM độc lập trong Settings, SFX mặc định bật cho phiên mới.
- [x] **Task 29**: Test và sửa Steal 25% + 50% không nhận timer/bom từ dòng bài học; kiểm tra phép tính, điểm âm/0 và timer đã tắt.
- [x] **Task 30**: Team Challenge: avatar đội thắng lắc và sáng viền trong lúc quay điểm, khóa hai lựa chọn và chỉ cộng một lần.
- [x] **Task 31**: Bonus sáu Pokémon Fire/Water/Grass/Electric/Psychic/Ghost, sáu màu, lựa chọn ngẫu nhiên không trùng, layout galaxy 3×2.

## Balanced / Random điểm thường (anh duyệt 2026-12-06)

- [x] **Task 32**: Thêm lựa chọn `Balanced` (mặc định) / `Random`, đổi áp dụng ngay cho lá thường kế tiếp, không khởi động lại ván.
- [x] **Task 33**: Balanced dùng một ngưỡng duy nhất `1,5 × ((Min cộng + Max cộng) ÷ 2)` cho cả Bomb và chọn mức điểm; tại/vượt ngưỡng: đội dẫn `2/3` Bomb, đội thấp `15%`; dưới ngưỡng cả hai `30%`.
- [x] **Task 34**: Random luôn Bomb 30% sau lá thường đầu tiên, không đọc điểm hai đội và bốc trên toàn bộ khoảng Min/Max.
- [x] **Task 35**: Lưu lựa chọn qua tải lại và bản sao lưu; dữ liệu cũ/lỗi tự về Balanced. Đã chạy test Node và kiểm tra trình duyệt thật trước khi phát hành.

## Skill Arena: Avatar động & học tập có chiến thuật (anh duyệt lập kế hoạch 2026-10-24)

- [ ] **Task 16**: Hai Pokémon ở màn kỹ năng lấy Avatar đúng Stage của đội đang chơi và đối thủ
- [ ] **Task 17**: Tiêu đề/màu màn kỹ năng theo tên và hệ Pokémon đã chọn
- [ ] **Task 18**: Làm Skill Arena: Trả lời đúng / Cả đội hỗ trợ / SKIP rõ ràng
- [ ] **Task 19**: Lưu câu bỏ qua/sai để ưu tiên ôn ở vòng tiếp theo
- [ ] **Task 20**: Combo 3 đúng là hiệu ứng Skill Burst, không nhân điểm
- [ ] **Task 21**: Cài đặt, backup/restore, test laptop/điện thoại, push Pages.
