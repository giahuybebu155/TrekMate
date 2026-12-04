# Giai đoạn 3: Product Requirements

Tài liệu trong thư mục này được tạo và cập nhật bằng skill `trekmate-product` (`.claude/skills/trekmate-product/`). Đầu vào là **đầu ra** của Giai đoạn 1 (`docs/01-discovery/`) và Giai đoạn 2 (`docs/02-design/`). Agent code ở Giai đoạn 4 đọc các file dưới đây và làm theo từng user story.

Từ viết tắt (FR, US, AC, PG…) được giải nghĩa trong [bảng thuật ngữ](../00-process/glossary.md).

## Cách chạy

Trong Claude Code, tại thư mục repo:
- Chạy toàn bộ: "chạy giai đoạn 3 cho TrekMate" / "viết PRD và user story". Nên chạy sau khi Giai đoạn 1 có Journey & Features và Giai đoạn 2 có Screens, Flows.
- Cập nhật một chủ đề: "cập nhật data model trips", "viết lại AC cho US-07", "xếp lại sprint 2"…

## Độ phủ chủ đề

| Chủ đề | File | Trạng thái | Mức tin cậy chính | Khoảng trống lớn nhất |
|---|---|---|---|---|
| PRD | `01-prd.md` | draft | trung bình | PG-5 (link hiện bản mới nhất) |
| Use Cases | `02-use-cases.md` | draft | trung bình | PG-2 (luồng tạm) |
| User Stories | `03-user-stories.md` | draft | trung bình | PG-2 (màn hình tạm), G-6 |
| Data Model | `04-data-model.md` | draft | trung bình | PG-4 (bản chép POI trong chuyến) |
| AI Contract | `05-ai-contract.md` | draft | trung bình | A-AI1 (p95 ≤ 15 giây chưa đo) |
| Functions | `06-functions.md` | draft | trung bình | A-F2 (thẻ OG trên Zalo) |
| Backlog | `07-backlog.md` | draft | thấp (tiến độ) | Năng lực và ngày bắt đầu `[TBD]`; MVP chưa duyệt |

Trạng thái: `Chưa có` · `draft` · `approved`. Bảng này được skill cập nhật sau mỗi lần chạy.

## Đầu vào đã dùng

Skill ghi trạng thái từng chủ đề đầu vào (approved / draft / Chưa có) ở lần chạy gần nhất.

Lần chạy V1: 04/12/2026.

| Giai đoạn | Chủ đề | Trạng thái khi dùng | Ghi chú |
|---|---|---|---|
| GĐ1 | Problem, Personas, Vision, Blueprint, Journey & Features, Roadmap | draft (cả 7 chủ đề) | Phạm vi MVP chưa được PO duyệt; FR mang tin cậy tối đa trung bình |
| GĐ2 | Screens, Flows, Components, Tokens | **Chưa có** | Dùng `sources/prior-screens.md`, `prior-ux-flows.md`, `prior-DESIGN.md` như `[INF]`; mọi `Snn` là ⚠ màn hình tạm (PG-2) |
| — | `decision-log.md` | DEC | D0.2, D0.3 (sửa), D3, D4, D5, D7 (sửa lần 2), D8, Q1–Q5 |
| — | Tài liệu web | DOC | Gemini structured output, Cloud Functions 2nd gen, Firestore limits (tra 12/2026) |

## Ma trận truy vết

Skill cập nhật sau mỗi lần chạy. Ô trống là lỗi cần sửa hoặc một `PG-n`.

| F-Mn-nn | FR | US | Màn hình (⚠ tạm) | Sprint |
|---|---|---|---|---|
| F-M1-01 | FR-01 | US-04 | S02 | SP-0 |
| F-M1-02 | FR-02, FR-03 | US-05 | S02, S13 | SP-0 |
| F-M1-03 | FR-04 | US-07 | S13 | SP-5 |
| F-M1-04 | FR-05 | US-06 | A05 | SP-1 |
| F-M2-01 | FR-06 | US-11 | S03 | SP-4 |
| F-M2-02 | FR-07 | US-12 | S04 | SP-4 |
| F-M3-01 | FR-08, FR-28 | US-13 | S01, S05 | SP-2 |
| F-M3-02 | FR-09, FR-28 | US-14 | S06, S07 | SP-2 |
| F-M3-03 | FR-10 | US-15 | S07 | SP-2 |
| F-M3-04 | FR-11, FR-12 | US-16, US-17 | S07 | SP-3 |
| F-M3-05 | FR-13 | US-14, US-18 | S07 | SP-2 |
| F-M3-06 | FR-14 | US-15, US-20 | S07, S08 | SP-2, SP-3 |
| F-M4-01 | FR-15 | US-25 | S04 | SP-5 |
| F-M4-02 | FR-16 | US-26 | S04 | SP-5 |
| F-M5-01 | FR-17, FR-18 | US-03, US-08, US-09 | A01, A02, A03, A04 | SP-0, SP-1 |
| F-M5-02 | FR-19 | US-10 | A03 | SP-1 |
| F-M7-01 | FR-20, FR-27 | US-19 | S09 | SP-3 |
| F-M7-02 | FR-21, FR-22 | US-20, US-21 | S08, S04 | SP-3, SP-4 |
| F-M7-03 | FR-23, FR-24 | US-22 | S07, S10 (khối bình luận chưa có màn, PG-2) | SP-5 |
| F-M10-01 | FR-25, FR-26 | US-23, US-24 | S07, S10 | SP-4 |
| NFR (KPI-3…7) | NFR-01…NFR-13 | US-01, US-02, US-27 | — | SP-0, SP-5 |

Đối chiếu V1 (04/12/2026): mọi F Must/Should MVP có FR; mọi FR có US; mọi màn MVP trong `prior-screens.md` có US; mọi collection có US dùng và có dòng trong ma trận quyền; mọi US nằm trong đúng một sprint; không phụ thuộc nào bị đảo thứ tự.

## Nguồn

| File | Loại | Nội dung |
|---|---|---|
| `sources/product-gaps.md` | — | Hàng đợi câu hỏi của giai đoạn |
| `../02-design/sources/prior-*` | INF/PROP | Bản nháp thiết kế cũ, dùng tạm cho màn hình và luồng |
| `../01-discovery/` | — | Đầu ra Giai đoạn 1 |
| `../02-design/` | — | Đầu ra Giai đoạn 2 |
| `../00-process/po-answers.md` | STK | Câu trả lời của Product Owner |
| `../00-process/decision-log.md` | DEC | Quyết định đã duyệt |
