---
topic: Components
status: draft
sources: [prior-DESIGN, team-design-notes, DESIGN, 01-direction, 06-journey-features, decision-log, 01-prd, 04-data-model]
updated: 2026-12-04
---

# Components

> **Từ viết tắt trong file:** **C-…** = mã component · **Snn / Ann / X01** = màn hình người dùng / quản trị / trang lỗi · **POI** = địa điểm · **AI** = Gemini · **CTA** = nút hành động chính · **BR-nn** = quy tắc nghiệp vụ trong PRD · **T-n** = mục mượn từ repo nhóm · **aria** = thuộc tính hỗ trợ trình đọc màn hình. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 41 component, 39 trong MVP: 18 component cơ bản dựa thẳng trên shadcn/ui, 21 component nghiệp vụ ghép từ chúng, 2 để Sau MVP. [DEC: D0.2]
- So với bản nháp 14/11: **thêm** C-CommentThread, C-ReviewItem, C-ReviewSheet, C-ShareSheet, C-TripCard, C-StepIndicator, C-AiQuotaNote, C-StickyActionBar, C-ErrorState; **chuyển sang Sau MVP** C-MapView, C-TravelSegment (cần M8).
- Quy tắc toàn cục: mỗi màn tối đa **một** nút `accent`; chỉ token ngữ nghĩa; mọi component dữ liệu có loading, empty, error.

## Quy tắc chung (áp dụng mọi component)

1. **Chỉ token ngữ nghĩa** từ `DESIGN.md` §1.2. Không hex, không cỡ chữ hay khoảng cách ngoài thang.
2. **Một CTA vàng mỗi màn.** Nút `accent` dành cho hành động tạo giá trị chính của màn đó.
3. **Trạng thái control:** default, hover, focus-visible (vòng 2 px `ring`, lệch 2 px), active, disabled, loading (spinner nhỏ, giữ chiều rộng, chặn bấm lặp).
4. **Trạng thái dữ liệu** (T-1, mở rộng từ bản nháp cũ):

| Trạng thái | Khi nào | Bắt buộc thể hiện |
|---|---|---|
| loading | Đang tải | C-Skeleton đúng hình nội dung; chặn gửi lặp |
| empty | Không có dữ liệu | C-EmptyState: một câu + một nút |
| error | Tải hoặc lưu thất bại | C-ErrorState: chuyện gì xảy ra + "Thử lại"; không báo đã lưu khi chưa lưu |
| success | Có dữ liệu / đã lưu | Nội dung; toast khi vừa lưu |
| validation | Dữ liệu nhập sai | Lỗi ngay dưới ô, gắn `aria-describedby`; **giữ dữ liệu đã nhập** |
| forbidden | Không có quyền | X01 403; không lộ dữ liệu |
| offline | Mất mạng | Thanh báo "Bạn đang ngoại tuyến. Thay đổi chưa được lưu."; nút gửi tắt |
| stale | Dữ liệu đổi trong lúc xem (link chia sẻ bị tắt, POI bị ẩn) | Thông báo + tải lại; không ghi đè im lặng |

5. **Khả năng truy cập:** phần tử thật (`button`, `a`, `input` + `label`); icon-only có `aria-label`; dialog giữ focus bên trong và **trả focus về chỗ cũ khi đóng** (T-9); không truyền tin chỉ bằng màu.
6. **Hộp thoại trên điện thoại** là bottom sheet; từ `md` là dialog giữa màn hình.

## Tổng quan

| ID | Component | Dựa trên | Biến thể | Dùng ở màn hình | Phạm vi |
|---|---|---|---|---|---|
| C-Button | Nút | shadcn `Button` | primary · accent · secondary · ghost · destructive; sm 36 · md 44 · lg 52 px | Mọi màn | MVP |
| C-Input | Ô nhập, ô nhiều dòng | shadcn `Input`, `Textarea`, `Label` | default · error · disabled; có bộ đếm ký tự | S02, S05, S08, S13, A03, A04 | MVP |
| C-Select | Chọn một / tìm và chọn | shadcn `Select`, `Combobox` (`Command` + `Popover`) | — | S01, S05, A02, A03 | MVP |
| C-DateRange | Chọn ngày đi, ngày về | shadcn `Calendar` + `Popover` | — | S05 | MVP |
| C-Stepper | Tăng/giảm số | `Button` + `Input` | — | S05 (số người) | MVP |
| C-Chip | Chip bật/tắt | shadcn `Toggle` | default · selected | S03, S05 | MVP |
| C-Segmented | Chọn một trong 3 | shadcn `ToggleGroup` | — | S05 (ngân sách, nhịp độ) | MVP |
| C-Tabs | Tab | shadcn `Tabs` | — | S07, S09, S10 | MVP |
| C-Sheet | Bottom sheet / dialog | shadcn `Sheet`, `Dialog` | — | S04, S07, S08 | MVP |
| C-ConfirmDialog | Xác nhận thao tác phá huỷ hoặc ghi đè | shadcn `AlertDialog` | default · destructive | S07, S08, S09, A02, A05 | MVP |
| C-Toast | Thông báo ngắn | shadcn `Sonner` | success · error · info | Mọi màn có lưu | MVP |
| C-Skeleton | Khối chờ | shadcn `Skeleton` | — | Mọi màn có dữ liệu | MVP |
| C-Avatar | Ảnh người dùng | shadcn `Avatar` | 24 · 32 · 40 px | S07, S10, S04, S13 | MVP |
| C-DropdownMenu | Menu ⋯ | shadcn `DropdownMenu` | — | S07, S08, A02 | MVP |
| C-Badge | Nhãn | shadcn `Badge` | verified · ai · unverified · status | S03, S04, S07, S10, A02 | MVP |
| C-Switch | Công tắc | shadcn `Switch` | — | C-ShareSheet | MVP |
| C-DataTable | Bảng quản trị | shadcn `Table` + TanStack Table | — | A02, A04, A05 | MVP |
| C-Pagination | Tải thêm | `Button` | — | S03 | MVP |
| C-TopBar | Thanh trên (≥ `lg`) | tự ghép | guest · user · admin | Mọi màn người dùng | MVP |
| C-BottomNav | Thanh dưới (< `lg`) | tự ghép | — | S01, S03, S09, S13 | MVP |
| C-StickyActionBar | Thanh hành động dính đáy | tự ghép | 1 nút · 2 nút | S05, S07, S08 | MVP |
| C-EmptyState | Trạng thái rỗng | tự ghép | — | S03, S04, S07, S09, A02 | MVP |
| C-ErrorState | Trạng thái lỗi | tự ghép | inline · page | Mọi màn có dữ liệu, X01 | MVP |
| C-AiNotice | Khối nhắc nội dung AI | tự ghép | — | S06, S07, S10 | MVP |
| C-AiQuotaNote | Dòng lượt AI còn lại | tự ghép | normal · low · exhausted | S05, S07 | MVP |
| C-StepIndicator | Tiến trình wizard | tự ghép | — | S05 | MVP |
| C-DestinationCard | Thẻ điểm đến | `Card` | default · compact | S01, S03 | MVP |
| C-PoiCard | Thẻ địa điểm | `Card` + C-Badge | default · compact | S03, S08 (sheet thêm điểm) | MVP |
| C-DayChips | Chọn ngày | C-Chip | — | S07, S08, S10 | MVP |
| C-DayHeader | Đầu mỗi ngày | tự ghép | view · edit · readonly | S07, S08, S10 | MVP |
| C-ItineraryItem | Mục lịch trình | `Card` + C-Badge | view · editing · readonly | S07, S08, S10 | MVP |
| C-CostSummary | Tóm tắt chi phí | `Card` | full · compact | S07, S10, S09 (compact) | MVP |
| C-TripCard | Thẻ chuyến đi | `Card` | — | S01, S09 | MVP |
| C-ShareSheet | Bật link và chia sẻ | C-Sheet + C-Switch | — | S07 | MVP |
| C-CommentThread | Danh sách + ô bình luận | tự ghép | owner · viewer · guest | S07, S10 | MVP |
| C-RatingStars | Sao đánh giá | tự ghép | display · input | S03, S04 | MVP |
| C-ReviewItem | Một đánh giá | tự ghép | — | S04 | MVP |
| C-ReviewSheet | Viết / sửa đánh giá | C-Sheet + C-RatingStars + C-Input | create · edit | S04 | MVP |
| C-AdminSidebar | Menu quản trị | tự ghép | — | A01–A05 | MVP |
| C-MapView | Bản đồ marker theo ngày | Google Maps JS | full · embedded | S07, S04 | **Sau MVP** (M8) |
| C-TravelSegment | Đoạn di chuyển giữa hai điểm | tự ghép | — | S07 | **Sau MVP** (cần dữ liệu tuyến M8) |

---

## Component nghiệp vụ

### C-Badge (nhãn tin cậy)
- **Mục đích:** cho biết thông tin đến từ đâu, để người dùng không nhầm nội dung AI với sự thật (PAIN-3).
- **Biến thể:**

| Biến thể | Chữ | Icon | Token |
|---|---|---|---|
| `verified` | "Đã xác minh" | `BadgeCheck` | `success-surface` / `success-foreground` |
| `ai` | "AI đề xuất" | `Sparkles` | `ai-surface`, viền `ai-border` / `ai-foreground` |
| `unverified` | "Chưa xác minh" | `CircleHelp` | `surface`, viền `border`, chữ `muted-foreground` |
| `status` | "Bản nháp", "Đã lưu", "Đang chia sẻ", "Ẩn", "Đã khoá" | — | `muted` / `foreground` |

- **Nội dung:** khi có thời điểm cập nhật dữ liệu POI, hiện thêm "Cập nhật dd/mm/yyyy" bằng `caption` cạnh nhãn (T-8).
- **Truy cập:** luôn có chữ; icon `aria-hidden`.

### C-AiNotice
- **Mục đích:** nhắc lịch do AI tạo là gợi ý (T-4).
- **Giải phẫu:** icon `Sparkles` · một câu · (tuỳ chọn) link "Vì sao có điểm chưa xác minh?".
- **Chữ:** "Lịch trình do AI đề xuất. Hãy kiểm tra giờ mở cửa trước khi đi."
- **Token:** `ai-surface`, viền `ai-border`, chữ `ai-foreground`, `radius-lg`.
- **Không dùng khi:** chuyến tạo tay (`source = manual`).

### C-AiQuotaNote
- **Mục đích:** cho biết còn bao nhiêu lượt AI hôm nay trước khi bấm (FR-28, BR-04).
- **Biến thể:** `normal` (≥ 3 lượt) chữ `muted-foreground`: "Còn 7/10 lượt tạo hôm nay" · `low` (1–2 lượt) token `warning`: "Còn 2/10 lượt tạo hôm nay" · `exhausted` token `destructive`: "Bạn đã dùng hết 10 lượt hôm nay. Lượt mới có lúc 00:00."
- **Hành vi:** `exhausted` làm nút tạo/tạo lại bị tắt, có `aria-describedby` trỏ vào dòng này.

### C-StepIndicator
- **Mục đích:** cho biết đang ở bước mấy của wizard S05.
- **Giải phẫu:** "Bước 2/4 · Ngân sách" + thanh 4 đoạn. Đoạn đã xong `primary`, đang làm `primary` viền, chưa tới `muted`.
- **Truy cập:** `aria-label="Bước 2 trên 4: Ngân sách"`; không phải thanh tiến độ %.

### C-DestinationCard
- **Giải phẫu:** ảnh 4:3 + `overlay` · tên (h3, chữ trắng trên overlay) · vùng · "x địa điểm" (`caption`).
- **Biến thể:** `default` (lưới), `compact` (gợi ý trong combobox, không ảnh).
- **Trạng thái:** loading skeleton 4:3; ảnh lỗi → nền `success-surface` + icon `Mountain`.
- **Nội dung:** tên tối đa 1 dòng, cắt "…".

### C-PoiCard
- **Giải phẫu:** ảnh 4:3 · tên (h3, tối đa 2 dòng) · icon + tên danh mục · C-RatingStars `display` + "(12)" · giá tham khảo "50.000–120.000 ₫/người" · C-Badge.
- **Biến thể:** `default` (S03), `compact` (một hàng, ảnh 56 × 56 px, dùng trong sheet thêm điểm ở S08 và S04).
- **Trạng thái:** loading; ảnh lỗi; POI ẩn trong lúc xem → "Địa điểm không còn khả dụng" (stale).
- **Truy cập:** cả thẻ là một `a` tới S04; nút phụ trong thẻ (nếu có) không lồng trong `a`.

### C-DayChips và C-DayHeader
- **C-DayChips:** hàng chip cuộn ngang "N1 · T7 21/12". Chip đang chọn `selected-*`; chấm màu ngày theo `DESIGN.md` §1.4 kèm số. Vai trò `tablist`.
- **C-DayHeader:** "Ngày 1 · T7, 21/12" (h2) · "Chi phí ngày: 450.000 ₫/người (ước tính)" · hành động.
  - `view`: nút ghost "Tạo lại ngày này" (icon `RefreshCw`), tắt khi hết lượt.
  - `edit`: không có tạo lại; có "+ Thêm địa điểm" ở cuối ngày.
  - `readonly` (S10): chỉ tiêu đề và chi phí.
  - Trạng thái **đang tạo lại**: các mục của ngày đó thành skeleton, ngày khác giữ nguyên; lỗi → hiện lại nội dung cũ + C-Toast lỗi (T-5).

### C-ItineraryItem
- **Giải phẫu:** giờ "08:00–09:30" (tabular) · tên POI (link S04 nếu có `poiId`) · icon + danh mục · C-Badge `verified` hoặc `unverified` · chi phí/người hoặc "Chưa có giá" · ghi chú AI (C-AiNotice thu nhỏ, tối đa 2 dòng, nút "Xem thêm").
- **Biến thể:** `view` (S07), `editing` (S08: tay kéo `GripVertical` + menu ⋯: Lên, Xuống, Chuyển sang ngày…, Đổi giờ, Xoá), `readonly` (S10: không link sửa).
- **Trạng thái riêng:** cảnh báo không chặn "Trùng giờ với mục trước" hoặc "Ngoài giờ mở cửa" bằng token `warning` + icon `TriangleAlert`; giờ kết thúc ≤ giờ bắt đầu → lỗi `destructive`, chặn lưu.
- **Truy cập:** kéo thả luôn có phương án bằng nút Lên/Xuống (NFR-09); danh sách là `ol`.

### C-CostSummary
- **Mục đích:** trả lời "mỗi người góp bao nhiêu" (JTBD-2) mà không làm như con số chính xác (T-7).
- **Giải phẫu (`full`):** số lớn "Mỗi người: 1.250.000 ₫" (h1, tabular) · "Tổng cả nhóm: 6.250.000 ₫ · 5 người" · bảng theo ngày (Ngày 1, 2, 3 → tiền/người) · dòng "x điểm chưa có giá, chưa tính vào tổng" (nếu có) · chú thích "Chi phí ước tính, có thể thay đổi".
- **Biến thể:** `compact` (S09, S10 đầu trang): "≈ 1.250.000 ₫/người".
- **Quy tắc:** số tính theo BR-02, BR-03; ký hiệu "≈" ở bản compact; không có phân bổ theo hạng mục ở MVP (F-M6-01 sau MVP).

### C-TripCard
- **Giải phẫu:** ảnh điểm đến 4:3 · tên chuyến · "21–23/12/2026 · 3 ngày · 5 người" · C-CostSummary `compact` · C-Badge `status` (Bản nháp / Đang chia sẻ).
- **Hành động:** chạm thẻ mở S07; menu ⋯ có "Xoá chuyến đi" (C-ConfirmDialog destructive).

### C-ShareSheet
- **Mục đích:** bật link chỉ xem và gửi vào Zalo (JTBD-3, F-M10-01).
- **Giải phẫu:** tiêu đề "Chia sẻ chuyến đi" · C-Switch "Cho phép xem bằng link" · khi bật: ô link chỉ đọc + nút "Sao chép link" + nút primary "Chia sẻ" (Web Share) · dòng giải thích "Ai có link đều xem được lịch và bình luận. Tắt bất cứ lúc nào."
- **Trạng thái:** chuyến `draft` → công tắc tắt, dòng "Lưu chuyến đi trước khi chia sẻ."; đang bật/tắt → loading trên công tắc; trình duyệt không có Web Share → chỉ nút "Sao chép link", toast "Đã sao chép link".

### C-CommentThread
- **Mục đích:** bình luận dưới chuyến (F-M7-03, JTBD-8).
- **Giải phẫu:** tiêu đề "Bình luận (n)" · danh sách: C-Avatar 32 · tên · thời gian tương đối ("2 giờ trước", ngày đầy đủ trong `title`) · nội dung · menu ⋯ "Xoá" (chỉ người viết hoặc chủ chuyến) · ô nhập ở cuối (C-Input nhiều dòng, đếm "0/500") + nút secondary "Gửi".
- **Biến thể:**
  - `owner` (S07): xem, viết, xoá mọi bình luận.
  - `viewer` (S10, đã đăng nhập): xem, viết, xoá bình luận của mình.
  - `guest` (S10, chưa đăng nhập): xem; thay ô nhập bằng nút secondary "Đăng nhập để bình luận" (giả định A-4, DG-1).
- **Trạng thái:** empty "Chưa có bình luận nào. Hãy là người đầu tiên." · loading 3 dòng skeleton · lỗi gửi "Không gửi được bình luận. Vui lòng thử lại." (giữ nội dung trong ô) · validation rỗng hoặc > 500 ký tự (BR-08) · stale: link bị tắt trong lúc xem → "Chuyến đi này không còn được chia sẻ."
- **Truy cập:** danh sách là `ul`; bình luận mới được thông báo bằng `aria-live="polite"`.

### C-RatingStars
- **Biến thể:** `display` (sao + "4,3" + "(12)"), `input` (5 nút radio, nhãn "1 sao"… "5 sao", điều khiển bằng mũi tên).
- **Token:** sao đầy `accent`, sao rỗng viền `border`. Điểm luôn hiện bằng số bên cạnh (không chỉ màu).

### C-ReviewItem
- **Giải phẫu:** C-Avatar · tên · C-RatingStars `display` (không có số lượng) · ngày "21/12/2026" · nhận xét (6 dòng, "Xem thêm").
- **Biến thể "của tôi":** thêm menu ⋯ "Sửa", "Xoá".

### C-ReviewSheet
- **Giải phẫu:** tiêu đề "Viết đánh giá" / "Sửa đánh giá" · C-RatingStars `input` · C-Input nhiều dòng "Nhận xét" (đếm "0/1.000", tối thiểu 10 ký tự, BR-09) · nút primary "Gửi đánh giá".
- **Trạng thái:** validation; loading khi gửi; lỗi giữ nội dung.

### C-EmptyState và C-ErrorState
- **C-EmptyState:** icon 24 px `muted-foreground` · một câu `body-lg` · một nút (primary hoặc secondary, không accent trừ khi là CTA duy nhất của màn).
- **C-ErrorState:** icon `CircleAlert` `destructive` · "chuyện gì xảy ra" · "làm gì tiếp" · nút "Thử lại". Biến thể `page` dùng cho X01 (có "Về trang chủ").

### C-StickyActionBar
- **Mục đích:** đặt hành động chính trong vùng ngón cái (Direction: một tay).
- **Giải phẫu:** nền `surface`, `shadow-md`, lề an toàn đáy (`env(safe-area-inset-bottom)`); 1 nút full-width, hoặc 2 nút (trái ghost/secondary, phải primary/accent).
- **Breakpoint:** từ `lg` không dính, nằm cuối nội dung hoặc ở đầu trang.

### C-TopBar và C-BottomNav
- **C-TopBar (≥ `lg`):** logo → S01 · "Khám phá" · "Chuyến đi của tôi" · nút accent "Tạo chuyến đi" (trừ khi màn đã có CTA vàng khác, khi đó thành primary) · khách: "Đăng nhập"; đã đăng nhập: C-Avatar mở menu (Tài khoản, Quản trị nếu là Admin, Đăng xuất).
- **C-BottomNav (< `lg`):** Khám phá · Chuyến đi · **Tạo** (nút tròn giữa, accent) · Tài khoản. *(Bản nháp có ô Thông báo; ẩn vì M11 sau MVP.)* Ẩn ở S05, S06, S08 để nhường chỗ cho C-StickyActionBar.
- **Truy cập:** `nav` có `aria-label`; mục hiện tại `aria-current="page"`.

## Mẫu bố cục

| Mẫu | Mô tả | Dùng ở |
|---|---|---|
| Trang thường | C-TopBar / C-BottomNav + nội dung tối đa 1200 px | S01, S03, S09 |
| Trang đọc | Nội dung tối đa 720 px, một cột | S02, S04, S05, S13 |
| Wizard | C-StepIndicator trên · một nhóm trường mỗi bước · C-StickyActionBar "Quay lại" / "Tiếp tục" | S05 |
| Chi tiết chuyến | Header ảnh · C-AiNotice · tab (điện thoại) hoặc 2 cột 7/5 (≥ `lg`) | S07, S10 |
| Sửa danh sách | Danh sách có tay kéo · C-StickyActionBar "Huỷ" / "Lưu thay đổi" | S08 |
| Quản trị | C-AdminSidebar trái + nội dung C-DataTable; tối ưu ≥ 1024 px | A01–A05 |

## Bàn giao
- **Screens:** chỉ dùng component trong bảng tổng quan; component Sau MVP không xuất hiện ở màn MVP.
- **GĐ3–4:** mỗi `C-<Tên>` thành một file `src/components/<Tên>.tsx` (component nghiệp vụ) hoặc dùng thẳng shadcn (component cơ bản). Props chính: `variant`, `state`, dữ liệu theo kiểu trong `docs/03-product/04-data-model.md`.
- **GĐ4:** TanStack Table cho C-DataTable là thư viện đi kèm hướng dẫn chính thức của shadcn/ui `[INF]`; nếu đội muốn tránh thêm thư viện, dùng `Table` thường + lọc ở client cho MVP.
