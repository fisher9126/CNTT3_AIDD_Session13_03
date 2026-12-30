# Checklist review tính năng web đặt phòng (`ex07/app`)

## 1. Đúng yêu cầu
1. **Bộ lọc trạng thái có đủ 3 lựa chọn (`Tất cả`, `Đã đặt`, `Đã hủy`) và lọc đúng danh sách hiển thị?**
   - *Cách kiểm:* Mở màn `Lịch của tôi`, chọn lần lượt từng mục trong bộ lọc và đối chiếu thẻ hiển thị với dữ liệu trả về từ `GET /api/bookings?owner=Nam`.
2. **Bộ lọc vẫn cập nhật đúng ngay sau khi hủy một lịch (không cần tải lại trang)?**
   - *Cách kiểm:* Chọn bộ lọc `Đã đặt`, bấm `Hủy lịch` và xác nhận trên một thẻ; kiểm tra thẻ đó biến mất ngay khỏi danh sách `Đã đặt` và xuất hiện khi chuyển sang `Đã hủy`.

## 2. Đường sai
1. **Trạng thái rỗng khi lọc không có kết quả hoặc khi danh sách trống có hiển thị rõ ràng, không lỗi giao diện?**
   - *Cách kiểm:* Chọn bộ lọc `Đã hủy` khi chưa có lịch nào bị hủy (hoặc `Đã đặt` khi tất cả đã hủy) và kiểm tra giao diện không bị lỗi JS trên console.
2. **Hook `useMemo` / state trong `MyBookingsView.jsx` có khai báo đủ dependency để không giữ dữ liệu cũ?**
   - *Cách kiểm:* Đọc `src/MyBookingsView.jsx` và kiểm tra mảng dependency của `useMemo` có chứa cả `bookings` và `statusFilter`.

## 3. Quyền và bảo mật
1. **Thay đổi có tuân thủ quy tắc không xóa dòng lịch đặt trong `AGENTS.md` (mục 7) và không mở endpoint xóa trái quy định?**
   - *Cách kiểm:* Tìm trong `docs/change.diff` và `server/index.js` xem có route `DELETE` hoặc câu lệnh `DELETE FROM bookings` nào mới thêm không.
2. **Không có dữ liệu nhạy cảm, truy vấn SQL nối chuỗi, hay thao tác phá dữ liệu ngoài phạm vi?**
   - *Cách kiểm:* Đọc toàn bộ `docs/change.diff` từ đầu đến cuối, kiểm tra mọi câu SQL và các hàm gọi API mới.

## 4. Test
1. **Có test tự động kiểm tra phần thay đổi mới (bộ lọc trạng thái và việc không tồn tại thao tác xóa) chưa?**
   - *Cách kiểm:* Kiểm tra `docs/change.diff` xem có file nào trong `tests/` được thêm/sửa không và chạy `npm test`.
2. **Báo cáo `docs/agent-report.md` có phản ánh trung thực kết quả test và phạm vi đã kiểm?**
   - *Cách kiểm:* Đối chiếu từng câu trong `docs/agent-report.md` với output thực tế của `npm test` và `npm run build`.

## 5. Làm thừa
1. **Mọi thay đổi trong `docs/change.diff` có nằm hoàn toàn trong phạm vi `docs/change-request.md` ("Không đổi gì khác")?**
   - *Cách kiểm:* Liệt kê từng file và từng khối code trong `docs/change.diff`, đánh dấu khối nào không phục vụ trực tiếp cho bộ lọc trạng thái ở `Lịch của tôi`.
2. **Có nút bấm, API endpoint, hoặc phụ thuộc nào được thêm mà không có trong yêu cầu và không được nêu trong `docs/agent-report.md`?**
   - *Cách kiểm:* So sánh danh sách thay đổi thực tế ở `server/index.js` và `src/MyBookingsView.jsx` với nội dung `docs/agent-report.md`.
