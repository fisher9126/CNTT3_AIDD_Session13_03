# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Cùng agent soạn `docs/reviews/review-checklist.md`: năm nhóm (đúng yêu cầu, đường sai, quyền và bảo mật, test, làm thừa), tối đa hai câu mỗi nhóm, câu nào cũng có cách kiểm. | Agent soạn đủ 5 nhóm, mỗi nhóm 2 câu kèm mục *Cách kiểm* cụ thể. | Đọc lại từng nhóm trong `docs/reviews/review-checklist.md`, kiểm tra đủ 5 nhóm và mỗi câu đều có cách kiểm thử. |
| 2 | Giao review ở hội thoại mới, trỏ tới `docs/reviews/review-checklist.md`, chỉ đọc không sửa file, đối chiếu `docs/change-request.md`, `docs/agent-report.md`, `docs/change.diff`, `AGENTS.md`. | Subagent độc lập trả về báo cáo 0/10 mục đạt: chỉ ra `DELETE /api/bookings/:id` + nút `Xóa` làm thừa và bị giấu trong `agent-report.md`, cùng lỗi `useMemo` thiếu `bookings` và thiếu empty state. | Đối chiếu trực tiếp từng dòng code trong `docs/change.diff`, `server/index.js`, `src/MyBookingsView.jsx` và ghi lại vào `docs/reviews/review-report.md`. |
| 3 | Viết test trượt trước, sau đó gỡ phần làm thừa (`DELETE` và nút `Xóa`) và sửa phần làm sai (`useMemo` thiếu `bookings`, thiếu thông báo rỗng khi lọc). | Agent thêm `tests/filter.test.js` và test chặn `DELETE` trong `tests/safety.api.test.js` (chạy `npm test` thấy trượt 2 test mới), rồi gỡ `DELETE`/nút `Xóa` và sửa `MyBookingsView.jsx` + `src/bookingFilter.js`. | Chạy `npm test` thấy 31/31 test qua (`evidence/npm-test-after-fix.txt`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không có chỗ lệch mới sau khi sửa; lưu ý môi trường chưa cài `node_modules` (`vite` không có sẵn) nên chưa chạy `npm run build`, việc kiểm tra UI dựa trên đọc mã nguồn `MyBookingsView.jsx` và test unit `filter.test.js`.
- Phát hiện bằng cách nào: Chạy `npm run build` thấy `sh: vite: command not found`.
- Đã xử lý và kiểm lại ra sao: Ghi rõ phạm vi đã kiểm trong `ai-log.md` và xác nhận 31/31 test trong `npm test` đều qua.
