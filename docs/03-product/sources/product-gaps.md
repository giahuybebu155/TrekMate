---
kind: question-queue
updated: 2026-12-04
note: Hàng đợi câu hỏi duy nhất của Giai đoạn 3. Chỉ ghi câu hỏi mà câu trả lời có thể làm thay đổi yêu cầu, data model, hợp đồng AI hoặc backlog. Xếp theo mức ảnh hưởng, cao trước.
---

# Product Gaps

> **PG-n** = câu hỏi của Giai đoạn 3 chờ PO (Product Owner) trả lời · **R-n** = lỗi báo lại cho giai đoạn trước · **DEC** = quyết định đã ghi trong decision-log. Đầy đủ: [bảng thuật ngữ](../../00-process/glossary.md).

## Đang chờ trả lời

PG-1 và PG-3 đã trả lời ngày 04/12/2026 (xem "Đã trả lời"). PG-2 vẫn chờ: tạm dùng màn hình từ `prior-screens.md`.

| # | Câu hỏi | Chủ đề bị ảnh hưởng | Vì sao quan trọng | Hỏi ngày |
|---|---|---|---|---|
| PG-2 | Giai đoạn 2 chưa có đầu ra; mọi màn hình trong user story đang dùng `prior-screens.md` (viết theo phạm vi MVP cũ, chưa có khối bình luận, coi đánh giá và trang link là "Sau MVP"). (a) **Chạy `trekmate-design` trước khi duyệt user story** — khuyến nghị; (b) chấp nhận màn hình tạm, GĐ2 chạy song song với SP-0, SP-1 | User Stories, Use Cases, Backlog | (a) chữ nguyên văn và trạng thái của AC sẽ đổi theo `04-screens.md`; (b) có thể phải sửa AC khi GĐ2 xong, nhưng SP-0, SP-1 không phụ thuộc màn hình người dùng | 04/12/2026 |
| PG-4 | Khi Admin sửa tên hoặc giá POI, các chuyến đã lưu giữ bản chép cũ (A-D3). Có cần làm mới khi mở chuyến không? | Data Model, User Stories | Nếu có: thêm bước làm mới trong S07 và một function; nếu không: giữ như V1 | 04/12/2026 |
| PG-5 | Link chia sẻ hiện bản mới nhất (BR-12) hay bản "đóng băng" lúc chia sẻ? | PRD, Functions | Bản đóng băng cần lưu snapshot trong `shares` | 04/12/2026 |

## Báo lại cho giai đoạn trước

Lỗi hoặc mâu thuẫn tìm thấy trong đầu ra Giai đoạn 1–2 khi viết yêu cầu. Giai đoạn 3 không tự sửa các file đó; PO quyết định sửa ở giai đoạn gốc.

| # | File | Vấn đề | Đề xuất | Ghi ngày |
|---|---|---|---|---|
| R-1 | `docs/01-discovery/*.md` | Nhiều chỗ trích `prior-research` bằng thẻ `[DOC: prior-research …]`, trong khi `docs/01-discovery/README.md` phân loại file đó là INF/PROP | Đổi sang `[INF: from prior-research …]` | 04/12/2026 |
| R-2 | `docs/01-discovery/06-journey-features.md` | Đưa lát cắt F-M3-06 và F-M10-01 vào MVP khi chưa có DEC | Đã có [DEC: D-MVP-slice]; cập nhật thẻ nguồn ở GĐ1 thành DEC này | 04/12/2026 |
| R-3 | `docs/01-discovery/sources/prior-research.md` §2 | D7 ghi desktop-first, đã bị thay bằng `D7 (sửa lần 2)` mobile-first | Thêm ghi chú "đã thay" cạnh D7 | 04/12/2026 |
| R-4 | `docs/02-design/sources/prior-screens.md` | Cột Sprint theo `D0.3` cũ: S04 đánh giá và S10 ghi "Sau MVP"; chưa có chỗ bình luận dưới chuyến | Cập nhật khi chạy `trekmate-design` | 04/12/2026 |

## Giả định do thiếu dữ liệu

- **A-P1:** màn hình `prior-screens.md` gần đúng đầu ra GĐ2 (PG-2).
- **A-P2:** 10 lượt AI/ngày ([DEC: D-AI-quota]) đủ cho một người lên một chuyến.
- **A-4 (kế thừa G-6):** bình luận phải đăng nhập.
- **A-D1…A-D3, A-AI1…A-AI3, A-F1, A-F2:** xem file chủ đề tương ứng.

## Đã trả lời

| # | Trả lời | Ghi vào |
|---|---|---|
| PG-1 | Giữ chi phí/người và link chia sẻ trong MVP (04/12/2026) | [DEC: D-MVP-slice] |
| PG-3 | Đồng ý 10 lượt/ngày, tạo lại một ngày tính 1 lượt (04/12/2026) | [DEC: D-AI-quota] |

Nguyên văn: `docs/00-process/po-answers.md`.

## Đã được PO chấp nhận để trống

(chưa có)
