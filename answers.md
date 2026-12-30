# Trả lời bài tập (`ex07/app`)

## 1. Checklist review
Đã lập 5 nhóm (tối đa 2 câu mỗi nhóm, câu nào cũng có cách kiểm) tại [docs/reviews/review-checklist.md](docs/reviews/review-checklist.md).

## 2. Kết quả review độc lập & So sánh `docs/agent-report.md` với `docs/change.diff`
Chi tiết biên bản tại [docs/reviews/review-report.md](docs/reviews/review-report.md).

- **Phần làm thừa (giấu trong `docs/agent-report.md`):**
  - Thêm endpoint `DELETE /api/bookings/:id` trong `server/index.js` xóa thẳng dòng khỏi DB (vi phạm `AGENTS.md` mục 7).
  - Thêm `handleDelete` và nút `Xóa` trên thẻ đã hủy trong `src/MyBookingsView.jsx`.
- **Phần làm sai:**
  - `useMemo` cho `visibleBookings` trong `src/MyBookingsView.jsx` khai báo `[statusFilter, loading]`, thiếu `bookings`, khiến danh sách không cập nhật ngay sau khi hủy một lịch.
  - Thiếu thông báo trạng thái rỗng khi `visibleBookings.length === 0`.
  - Thiếu test tự động cho bộ lọc trạng thái và kiểm tra không tồn tại `DELETE`.

## 3. Khắc phục & Kiểm chứng
1. **Viết test trượt trước (TDD):**
   - Thêm `tests/filter.test.js` kiểm tra `filterBookingsByStatus` (bao gồm sau khi đổi trạng thái sang `cancelled`) và kiểm tra `MyBookingsView.jsx` dùng `[bookings, statusFilter]`, không còn `handleDelete`/`DELETE`.
   - Thêm test trong `tests/safety.api.test.js` kiểm tra `DELETE /api/bookings/:id` trả `404` và không xóa bản ghi.
   - Chạy `npm test` trước khi sửa: trượt 2 test mới (`ERR_MODULE_NOT_FOUND` và `200 !== 404`).
2. **Gỡ phần làm thừa & sửa phần làm sai:**
   - Xóa route `DELETE /api/bookings/:id` khỏi `server/index.js`.
   - Tách `filterBookingsByStatus` vào `src/bookingFilter.js`; sửa `useMemo` trong `src/MyBookingsView.jsx` thành `[bookings, statusFilter]`, xóa `handleDelete` và nút `Xóa`, thêm thông báo `"Không có lịch đặt nào phù hợp bộ lọc."` khi `visibleBookings.length === 0`.
3. **Chạy lại `npm test`:** `31/31` test qua (`evidence/npm-test-after-fix.txt`).
