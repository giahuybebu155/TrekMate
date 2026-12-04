# Giai đoạn 2: Design System & Prototype

Tài liệu trong thư mục này được tạo và cập nhật bằng skill `trekmate-design` (`.claude/skills/trekmate-design/`). Đầu vào là kết quả Giai đoạn 1 trong `docs/01-discovery/`. Giai đoạn 3 (Requirements) và agent code đọc các file dưới đây.

Từ viết tắt và mã (PS, JTBD, MVP, Snn…) được giải nghĩa trong [bảng thuật ngữ](../00-process/glossary.md).

## Cách chạy

Trong Claude Code, tại thư mục repo:
- Chạy toàn bộ: "chạy design cho TrekMate". Nên chạy sau khi Giai đoạn 1 có ít nhất Personas, Vision và Journey & Features.
- Cập nhật một chủ đề: "cập nhật token màu", "cập nhật màn hình S07", "dựng prototype luồng tạo chuyến đi"…

## Độ phủ chủ đề

| Chủ đề | File | Trạng thái | Mức tin cậy chính | Khoảng trống lớn nhất |
|---|---|---|---|---|
| Direction | `01-direction.md` | draft | trung bình | Tham chiếu thị giác chưa duyệt với PO |
| Tokens | `DESIGN.md`, `design-tokens.json` | draft | cao | — |
| Components | `03-components.md` | draft | trung bình | DG-1 (quyền bình luận) |
| Screens | `04-screens.md` | draft | trung bình | DG-1; S03, S04, S13, Admin chưa có prototype |
| Flows | `05-flows.md` | draft | trung bình | DG-1 |
| Prototype | `prototype/` | draft | trung bình | 8/17 màn MVP đã dựng; chưa kiểm axe-core |

Trạng thái: `Chưa có` · `draft` · `approved`. Bảng này được skill cập nhật sau mỗi lần chạy.

## Nguồn

| File | Loại | Nội dung |
|---|---|---|
| `sources/prior-DESIGN.md` | PROP | Bản nháp design system mobile-first (14/11/2026): màu xanh lá rừng + vàng nắng, font Be Vietnam Pro, component |
| `sources/prior-design-tokens.json` | PROP | Token máy đọc của bản nháp trên |
| `sources/prior-screens.md` | PROP | Danh sách màn hình S01–S14, A01–A06 (phạm vi MVP theo quyết định cũ, cần cập nhật) |
| `sources/prior-ux-flows.md` | PROP | Luồng F1–F7 bằng Mermaid |
| `sources/team-design-notes.md` | PROP | Phần mượn có chọn lọc từ design của repo nhóm F5 (quy tắc trạng thái, DoR/DoD màn hình, nguyên tắc UX), theo lựa chọn PO 04/12/2026 |
| `sources/design-gaps.md` | — | Hàng đợi câu hỏi của giai đoạn |
| `../01-discovery/` | — | Đầu ra Giai đoạn 1 |
| `../00-process/po-answers.md` | STK | Câu trả lời của Product Owner |
| `../00-process/decision-log.md` | DEC | Quyết định đã duyệt |

Lưu ý: các bản nháp `prior-*` được viết trước khi MVP thêm M4 và bình luận chuyến đi (D0.3 sửa, 16/11/2026). V1 ngày 04/12/2026 đã cập nhật phạm vi theo D0.3 (sửa) và D-MVP-slice; `prior-*` giữ nguyên làm nguồn.

## Lần chạy gần nhất

04/12/2026: V1 cả 6 chủ đề. Gốc là `prior-*`; mượn quy tắc từ repo nhóm (`team-design-notes.md`). Việc tiếp theo: PO duyệt prototype, trả lời DG-1; chạy `trekmate-product` để thay màn hình tạm trong user story (PG-2, R-4).
