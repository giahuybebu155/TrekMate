# Thuật ngữ và từ viết tắt

Giải nghĩa mọi từ viết tắt và mã dùng trong `docs/` và trong các skill `.claude/skills/`. Tài liệu chỉ giải nghĩa ngắn ở lần đầu một từ xuất hiện; nghĩa đầy đủ ở đây. Thêm từ mới vào đây trước khi dùng nó trong tài liệu.

## 1. Quy trình và sản phẩm

| Viết tắt | Viết đầy đủ | Nghĩa trong dự án |
|---|---|---|
| GĐ | Giai đoạn | Một trong 5 giai đoạn: GĐ1 Discovery, GĐ2 Design, GĐ3 Product Requirements, GĐ4 Vibe Code, GĐ5 Present |
| PO | Product Owner | Người quyết định phạm vi và duyệt tài liệu |
| PM | Project Manager | Trưởng dự án |
| MVP | Minimum Viable Product | Bản sản phẩm nhỏ nhất đủ dùng, làm trước |
| PRD | Product Requirements Document | Tài liệu yêu cầu sản phẩm: làm gì, tốt đến đâu, theo quy tắc nào |
| JTBD | Jobs To Be Done | "Việc cần làm" của người dùng, viết dạng "Khi…, tôi muốn…, để…" |
| KPI | Key Performance Indicator | Chỉ số đo kết quả, ví dụ KPI-4 = thời gian tạo lịch |
| North Star | North Star Metric | Chỉ số chính thể hiện giá trị cho người dùng (KPI-1) |
| AARRR | Acquisition, Activation, Retention, Referral, Revenue | 5 bước đo hành trình người dùng: thu hút, kích hoạt, quay lại, giới thiệu, doanh thu |
| OKR, KR | Objectives and Key Results, Key Result | Mục tiêu và kết quả then chốt |
| MoSCoW | Must, Should, Could, Won't | 4 mức ưu tiên: bắt buộc, nên có, có thì tốt, lần này không làm |
| RICE | Reach, Impact, Confidence, Effort | Công thức chấm điểm ưu tiên: phạm vi × tác động × độ tin cậy ÷ công sức |
| INVEST | Independent, Negotiable, Valuable, Estimable, Small, Testable | 6 tiêu chí của một user story tốt |
| Sprint | — | Một vòng làm việc 1 tuần trong Scrum |
| DoR | Definition of Ready | Điều kiện để một story được đưa vào làm |
| DoD | Definition of Done | Điều kiện để một story được coi là xong |
| Story point (điểm) | — | Ước lượng công sức tương đối theo dãy 1, 2, 3, 5, 8 |
| Freemium | Free + Premium | Dùng miễn phí phần cơ bản, trả phí cho gói Premium |
| WTP | Willingness to pay | Mức sẵn lòng trả tiền |

## 2. Thẻ nguồn (trong ngoặc vuông)

| Thẻ | Viết đầy đủ | Nghĩa |
|---|---|---|
| `[DOC]` | Document | Lấy từ tài liệu hoặc trang web kiểm tra lại được |
| `[STK]` | Stakeholder | Lời một người nói (PO, giảng viên, người dùng) |
| `[INF]` | Inference | Suy luận của AI, có nêu căn cứ |
| `[PROP]` | Proposal | Đề xuất của AI, chưa ai chốt |
| `[DEC]` | Decision | Quyết định đã ghi trong `decision-log.md` |
| `[TBD]` | To Be Determined | Chưa có, cần tìm thêm |
| ⚠ tạm | — | Màn hình hoặc luồng lấy từ bản nháp thiết kế cũ, chờ Giai đoạn 2 |
| `T-n` | Team | Mục GĐ2 mượn từ repo tài liệu của nhóm, liệt kê trong `02-design/sources/team-design-notes.md` |

## 3. Mã định danh

| Mã | Nghĩa | Ví dụ | Ở đâu |
|---|---|---|---|
| `PS-n` | Problem Statement, vấn đề | PS-2 | `01-discovery/01-problem.md` |
| `Pn` | Persona | P1 Nhóm trưởng Minh | `01-discovery/02-personas.md` |
| `PAIN-n`, `GAIN-n` | Nỗi đau, điều người dùng mong có | PAIN-3 | `02-personas.md` |
| `Jn` | Journey, hành trình người dùng | J1 | `06-journey-features.md` |
| `Mn` | Module sản phẩm (M1 Tài khoản … M11 Thông báo) | M3 Lịch AI | `05-blueprint.md` |
| `Bn` | Khối giải pháp (Block) | B3 Lịch AI kiểm chứng | `05-blueprint.md` |
| `F-Mn-nn` | Feature, tính năng thuộc module | F-M3-04 | `06-journey-features.md` |
| `Rn` | Risk, rủi ro | R1 AI bịa địa điểm | `05-blueprint.md` |
| `A-n` | Assumption, giả định | A-4 | nhiều file |
| `D-…`, `Qn` | Decision, quyết định; Q là câu hỏi đã chốt ngày 14/11 | D5, Q3 | `00-process/decision-log.md` |
| `G-n`, `DG-n`, `PG-n` | Gap, câu hỏi chờ PO của GĐ1, GĐ2, GĐ3 | PG-2 | file `*-gaps.md` |
| `Snn`, `Ann`, `X01` | Screen: màn hình người dùng, màn quản trị (Admin), trang lỗi | S07 | `02-design` |
| `FLn` (bản cũ `Fn`) | Flow, luồng màn hình | F1 tạo chuyến | `02-design` |
| `C-<Tên>` | Component giao diện | C-PoiCard | `02-design` |
| `FR-nn` | Functional Requirement, yêu cầu chức năng | FR-11 | `03-product/01-prd.md` |
| `NFR-nn` | Non-Functional Requirement, yêu cầu phi chức năng (tốc độ, bảo mật, chi phí…) | NFR-01 | `01-prd.md` |
| `BR-nn` | Business Rule, quy tắc nghiệp vụ | BR-04 | `01-prd.md` |
| `UC-nn` | Use Case | UC-02 | `02-use-cases.md` |
| `EP-…` | Epic, nhóm story theo module | EP-M3 | `03-user-stories.md` |
| `US-nn` | User Story | US-14 | `03-user-stories.md` |
| `AC-nn.m` | Acceptance Criterion, tiêu chí chấp nhận thứ m của US-nn | AC-14.3 | `03-user-stories.md` |
| `SP-n` | Sprint | SP-2 | `07-backlog.md` |
| `EX-…` | Exception, ngoại lệ dùng chung | EX-NET mất mạng | `02-use-cases.md` |
| `Vn`, `Tn` | Bước kiểm tra (Validation) và ca kiểm thử (Test) của hợp đồng AI | V2, T5 | `05-ai-contract.md` |
| `R-n` (trong gaps) | Report, lỗi báo lại cho giai đoạn trước | R-1 | `product-gaps.md` |

## 4. Kỹ thuật

| Viết tắt | Viết đầy đủ | Nghĩa |
|---|---|---|
| AI | Artificial Intelligence | Ở đây là Gemini, mô hình AI của Google |
| POI | Point of Interest | Địa điểm: điểm tham quan, quán ăn, chỗ ở… |
| API | Application Programming Interface | Cổng để phần mềm gọi dịch vụ khác |
| SDK | Software Development Kit | Thư viện để gọi một dịch vụ, ví dụ `@google/genai` |
| JSON | JavaScript Object Notation | Định dạng dữ liệu dạng văn bản |
| JSON Schema | — | Mô tả cấu trúc JSON hợp lệ, dùng để bắt Gemini trả đúng khuôn |
| Zod | — | Thư viện TypeScript kiểm dữ liệu có đúng cấu trúc không |
| TS | TypeScript | JavaScript có kiểu dữ liệu |
| UI, UX | User Interface, User Experience | Giao diện; trải nghiệm người dùng |
| CTA | Call To Action | Nút hành động chính của màn hình; mỗi màn tối đa một nút CTA màu vàng |
| Skeleton | — | Khối xám giữ chỗ đúng hình nội dung trong lúc tải |
| Bottom sheet (sheet) | — | Hộp thoại trượt lên từ đáy màn hình điện thoại |
| CSS | Cascading Style Sheets | Ngôn ngữ định kiểu trang web; token được xuất thành biến CSS |
| HSL | Hue, Saturation, Lightness | Cách ghi màu theo sắc, độ bão hoà, độ sáng (quy ước của shadcn/ui) |
| px | pixel | Điểm ảnh, đơn vị kích thước giao diện |
| FE, BE | Frontend, Backend | Phần chạy trên trình duyệt; phần chạy trên máy chủ |
| CRUD | Create, Read, Update, Delete | Tạo, xem, sửa, xoá |
| Firestore | Cloud Firestore | Cơ sở dữ liệu của Firebase; dữ liệu chia thành collection và document |
| Security Rules (Rules) | — | Luật của Firestore quyết định ai được đọc, ghi dữ liệu nào |
| Cloud Functions (function) | — | Đoạn code chạy trên máy chủ Firebase; giữ khoá API bí mật |
| callable, trigger, scheduled | — | Function do app gọi; function tự chạy khi dữ liệu đổi; function chạy theo lịch |
| Custom claim (claim) | — | Nhãn gắn vào tài khoản đăng nhập, ví dụ `admin`, `locked` |
| Emulator | Firebase Emulator Suite | Bản Firebase chạy trên máy để thử và kiểm thử |
| Secret Manager | — | Nơi cất khoá API bí mật trên Google Cloud |
| TTL | Time To Live | Thời gian sống; hết hạn thì dữ liệu tự xoá |
| uuid | Universally Unique Identifier | Mã ngẫu nhiên không trùng |
| CI | Continuous Integration | Tự động chạy kiểm tra mỗi khi có PR |
| PR | Pull Request | Yêu cầu gộp thay đổi vào nhánh chính trên GitHub |
| OG | Open Graph | Thẻ trong trang web để Zalo, Messenger hiện ảnh và tiêu đề xem trước khi dán link |
| Web Share | Web Share API | Nút chia sẻ có sẵn của điện thoại |
| URL | Uniform Resource Locator | Địa chỉ trang web |
| HTTP, HTTPS | — | Giao thức truy cập web (S = có mã hoá) |
| p95 | Percentile 95 | 95% lần chạy nhanh hơn con số này |
| LCP | Largest Contentful Paint | Thời gian hiện phần nội dung lớn nhất của trang |
| INP, CLS | Interaction to Next Paint, Cumulative Layout Shift | Độ trễ khi bấm; độ xô lệch bố cục |
| WCAG 2.2 AA | Web Content Accessibility Guidelines | Chuẩn khả năng truy cập cho người khuyết tật, mức AA |
| axe-core (axe) | — | Công cụ tự động tìm lỗi khả năng truy cập |
| i18n | Internationalization | Chuẩn bị đa ngôn ngữ; chuỗi giao diện nằm trong `vi.json` |
| VNĐ, ₫ | Việt Nam đồng | Tiền, luôn là số nguyên |
| Places | Google Places API | Dịch vụ tra thông tin địa điểm của Google |
| e2e | End-to-end | Kiểm thử cả luồng như người dùng thật |
| Given / When / Then | — | Mẫu viết AC: Cho trước tình huống / Khi làm gì / Thì kết quả |
