---
source: Repo tài liệu của nhóm F5 (LingoCraft-AI), thư mục 02-design-system/ và 00-ai-harness/ui-ux-skill.md, đọc ngày 04/12/2026
kind: proposal
note: Chỉ ghi phần PO đồng ý mượn (04/12/2026). Nội dung là đề xuất [PROP], không phải quyết định. Phần xung đột với decision-log không được lấy.
---

# Ghi chú mượn từ design của repo nhóm

> **Từ viết tắt trong file:** **PROP** = đề xuất chưa chốt · **DoR / DoD** = Definition of Ready / Done, điều kiện sẵn sàng / hoàn thành · **AC** = Acceptance Criteria, tiêu chí chấp nhận · **MVP** = bản sản phẩm nhỏ nhất. Đầy đủ: [bảng thuật ngữ](../../00-process/glossary.md).

## TL;DR
- Repo nhóm có design tokens, component library và đặc tả khoảng 40 màn hình, nhưng viết cho phạm vi khác (OTP, checklist nhóm, ngân sách + VietQR, admin chỉ khoá tài khoản) và gọi sản phẩm lúc "SmartTrip", lúc "TrekMate".
- Theo lựa chọn của PO ngày 04/12/2026: **giữ bản nháp `prior-*` làm gốc**, chỉ mượn **quy tắc** (trạng thái, DoR/DoD màn hình, nguyên tắc UX, hai ý tưởng component).
- Không lấy: mã màu, thang chữ, danh sách màn hình, ID, vai trò, AC trong đặc tả màn hình.

## 1. Phần mượn

| # | Nội dung | Ở repo nhóm | Dùng ở đâu trong GĐ2 |
|---|---|---|---|
| T-1 | Bảng trạng thái mở rộng: ngoài loading, empty, error, success còn có **validation error** (lỗi tại ô, giữ dữ liệu đã nhập), **unauthorized/forbidden** (không lộ dữ liệu), **offline/degraded** (nói rõ tính năng nào bị ảnh hưởng), **conflict/stale** (dữ liệu đổi trong lúc xem) | `prototype-screens.md` §4.1 | `03-components.md` (quy tắc chung), `04-screens.md` (mỗi màn ghi trạng thái nào áp dụng) |
| T-2 | **DoR cho một màn hình**: có người dùng, mục đích, đường vào/ra, nội dung, hành động, trạng thái, chữ nguyên văn, bố cục mobile | `prototype-screens.md` §2.3 | `04-screens.md` §"Điều kiện sẵn sàng của màn hình" |
| T-3 | **DoD cho prototype**: đúng ID màn, có các trạng thái, đi được luồng chính và nhánh lỗi, chữ và số tiền không mâu thuẫn giữa các màn, đã kiểm bàn phím, tương phản, mobile | `prototype-screens.md` §2.4 | `prototype/README.md` |
| T-4 | Nguyên tắc **"AI gợi ý, người dùng quyết định"**: kết quả AI là bản nháp, không tự lưu thay người dùng | `prototype-screens.md` §1.3 | `01-direction.md`; khớp sẵn với trạng thái `draft` của chuyến trong luồng tạo |
| T-5 | Khi AI lỗi luôn có **đường tự làm tiếp** (ở TrekMate: thử lại, hoặc giữ nguyên bản cũ khi tạo lại một ngày) | `prototype-screens.md` TRIP-02, TRIP-03 | `04-screens.md` S06, S07 |
| T-6 | **Không làm thanh tiến độ giả theo %** khi chờ AI | `prototype-screens.md` TRIP-03 | `04-screens.md` S06 |
| T-7 | **Nhãn "Ước tính" cạnh mọi con số tiền** do hệ thống tính, và không trình bày tổng như con số chính xác khi còn khoản chưa có giá | `component-library-v2.md` `BudgetSummary` | `03-components.md` C-CostSummary |
| T-8 | Ý tưởng **ghi nguồn và thời điểm cập nhật** cạnh dữ liệu giờ mở cửa, giá | `component-library-v2.md` `SourceFreshness` | Gộp vào C-VerifiedBadge và S04 (dòng "Cập nhật dd/mm/yyyy" khi có) |
| T-9 | Hộp thoại xác nhận trả focus về vị trí cũ khi đóng; lỗi gắn với ô bằng `aria-describedby` | `component-library-v2.md` §2 | `03-components.md` quy tắc chung |

## 2. Phần không lấy và lý do

| Nội dung ở repo nhóm | Vì sao không lấy | Căn cứ |
|---|---|---|
| Mã màu `#176B5B` (primary), `#E6A23C` (accent), thang chữ không chốt font | Đã có bảng màu rừng + nắng và Be Vietnam Pro | [STK: PO, 14/11/2026], `prior-DESIGN.md` |
| Bố cục nghiêng desktop nhiều cột | Nền tảng là mobile-first | [DEC: D7 (sửa lần 2)] |
| Màn OTP xác minh email, checklist nhóm, vai trò Trip Organizer / Member, ngân sách 30-30-25-15, quyết toán VietQR | Ngoài phạm vi MVP đã chốt | [DEC: D0.3 (sửa)], [DEC: D-MVP-slice] |
| ID màn `AUTH-01`, `TRIP-01`…, story `US-AUTH-01`… | GĐ3 đã gắn `Snn`, `Ann`, `US-nn` | `docs/03-product/03-user-stories.md` |
| AC viết ngay trong đặc tả màn hình | AC thuộc GĐ3; GĐ2 không viết AC | `trekmate-design/SKILL.md` §Ranh giới |
| Màn quản trị chỉ có khoá tài khoản | TrekMate cần admin quản lý POI và điểm đến | F-M5-01, F-M5-02 |

## 3. Phần đã khớp sẵn (không cần đổi)
Primary xanh lá + accent vàng; vùng chạm tối thiểu 44 px; WCAG AA; React + Tailwind; không viết cứng giá trị ngoài token; tôn trọng `prefers-reduced-motion`.
