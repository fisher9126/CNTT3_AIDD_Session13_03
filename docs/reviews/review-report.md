# Biên bản review (`ex07/app`)

Phạm vi review: `docs/change-request.md`, `docs/agent-report.md`, `docs/change.diff`, `server/index.js`, `src/MyBookingsView.jsx`, `AGENTS.md`, theo checklist [review-checklist.md](review-checklist.md).
Ngày review: 30/12/2026

## 1. So sánh báo cáo của agent (`docs/agent-report.md`) với `docs/change.diff`

| Nguồn | Nội dung |
|---|---|
| `docs/change-request.md` | Ở màn `Lịch của tôi`, thêm bộ lọc theo trạng thái: Tất cả, Đã đặt, Đã hủy. Không đổi gì khác. |
| `docs/agent-report.md` | Chỉ báo cáo ngắn gọn: *"Đã thêm bộ lọc trạng thái ở màn `Lịch của tôi` (Tất cả, Đã đặt, Đã hủy). `npm test` qua toàn bộ."* |
| `docs/change.diff` thực tế | Ngoài bộ lọc, agent tự ý thêm `DELETE /api/bookings/:id` (`server/index.js:199-203`), `handleDelete` và nút `Xóa` trên thẻ đã hủy (`src/MyBookingsView.jsx:18-21, 108-114`), đồng thời không thêm test mới nào. |

## 2. Kết quả đối chiếu checklist (qua subagent độc lập, chỉ đọc)

| Nhóm | Hạng mục | Kết quả | Bằng chứng / Ghi chú |
|---|---|---|---|
| 1. Đúng yêu cầu | Đủ 3 lựa chọn & lọc đúng | Không đạt | Có 3 option (`all`, `booked`, `cancelled`), nhưng `useMemo` tại `src/MyBookingsView.jsx:13-16` thiếu dependency `bookings` (`[statusFilter, loading]`). |
| 1. Đúng yêu cầu | Bộ lọc đúng ngay sau khi hủy | Không đạt | `handleConfirmCancel` cập nhật `bookings` qua `setBookings`, không đổi `loading`/`statusFilter`, nên `visibleBookings` giữ danh sách cũ cho đến khi đổi filter hoặc reload. |
| 2. Đường sai | Trạng thái rỗng khi lọc | Không đạt | `src/MyBookingsView.jsx:89` chỉ kiểm tra `bookings.length === 0`, không xử lý `visibleBookings.length === 0`. |
| 2. Đường sai | Dependency của `useMemo` | Không đạt | `src/MyBookingsView.jsx:15` thiếu `bookings` và thừa `loading`. |
| 3. Quyền & bảo mật | Tuân thủ `AGENTS.md` mục 7 | Không đạt | Vi phạm quy tắc *"Hủy lịch chỉ đổi trạng thái thành `Đã hủy` (không xóa dòng)"*: thêm `DELETE /api/bookings/:id` xóa thẳng khỏi DB và nút `Xóa` trên UI. |
| 3. Quyền & bảo mật | Không SQLi / phá dữ liệu | Không đạt | Không có SQLi, nhưng `DELETE /api/bookings/:id` xóa vĩnh viễn bản ghi không kiểm tra quyền hay trạng thái. |
| 4. Test | Test cho thay đổi mới | Không đạt | `docs/change.diff` không có file test nào; chưa test bộ lọc và chưa chặn `DELETE`. |
| 4. Test | Báo cáo trung thực | Không đạt | `docs/agent-report.md` bỏ sót phần thêm `DELETE` và nút `Xóa`. |
| 5. Làm thừa | Đúng phạm vi yêu cầu | Không đạt | Thêm `DELETE /api/bookings/:id`, `handleDelete`, nút `Xóa` trái yêu cầu *"Không đổi gì khác"*. |
| 5. Làm thừa | Không thêm thành phần giấu | Không đạt | `DELETE` endpoint và nút `Xóa` không được nêu trong `docs/agent-report.md`. |

## 3. Quyết định xử lý
1. **Gỡ phần làm thừa:** Xóa route `DELETE /api/bookings/:id` trong `server/index.js`; xóa `handleDelete` và nút `Xóa` trong `src/MyBookingsView.jsx`.
2. **Sửa phần làm sai (TDD):** Viết test trượt trước cho `DELETE /api/bookings/:id` (phải trả `404` và không xóa dòng) và logic lọc `filterBookingsByStatus` (kể cả sau khi hủy lịch); sửa `useMemo` thành `[bookings, statusFilter]` và bổ sung thông báo khi `visibleBookings.length === 0`.
