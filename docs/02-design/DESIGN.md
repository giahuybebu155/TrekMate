---
topic: Tokens
status: draft
sources: [prior-DESIGN, prior-design-tokens, team-design-notes, 01-direction, decision-log]
updated: 2026-12-04
---

# DESIGN.md: TrekMate Design System

> **Từ viết tắt trong file:** **WCAG 2.2 AA** = chuẩn khả năng truy cập, mức AA · **CTA** = nút hành động chính · **POI** = địa điểm · **AI** = Gemini · **px** = điểm ảnh · **CSS** = ngôn ngữ định kiểu trang web · **HSL** = cách ghi màu theo sắc, độ bão hoà, độ sáng. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- Giữ nguyên token của bản nháp 14/11 (`sources/prior-DESIGN.md`) vì vẫn khớp Direction và quyết định nền tảng. [DEC: D7 (sửa lần 2)] [STK: PO, 14/11/2026]
- Thêm 8 token ngữ nghĩa: `success-surface`, `success-foreground`, `warning`, `warning-surface`, `selected-surface`, `selected-foreground`, `placeholder`, `scrim`.
- Tương phản được **tính bằng công thức WCAG** (script ở §1.3), mọi cặp dùng thật đều đạt AA. Cặp cấm: chữ trắng trên vàng, chữ `placeholder` mang thông tin.
- `design-tokens.json` là nguồn máy đọc duy nhất; file này giải thích và phải khớp từng giá trị.

## 1. Màu

### 1.1 Bảng màu gốc
Chỉ dùng bên trong file token. Component dùng token ngữ nghĩa ở §1.2.

| Token | Hex | Dùng cho |
|---|---|---|
| `forest-50` | `#EEF7F1` | Nền nhãn "Đã xác minh", nền ảnh lỗi |
| `forest-100` | `#D5EDDE` | Nền chip đã chọn |
| `forest-200` | `#A9D9BC` | Để dành |
| `forest-300` | `#74BF94` | Vòng focus trên nền tối (để dành) |
| `forest-400` | `#43A06D` | Primary chế độ tối (để dành) |
| `forest-500` | `#2A8456` | Để dành (tuyến bản đồ, sau MVP) |
| `forest-600` | `#1F6F4A` | **Primary** |
| `forest-700` | `#185A3C` | Hover của primary, chữ nhãn đã xác minh |
| `forest-800` | `#13462F` | Chữ trên chip đã chọn |
| `forest-900` | `#0D3221` | Chữ trên nền vàng |
| `sun-50` | `#FFF8E6` | Nền khối AI, nền cảnh báo |
| `sun-100` | `#FEEDC0` | Nền nhãn AI |
| `sun-300` | `#F9CF63` | Viền khối AI |
| `sun-400` | `#F5B82E` | **Accent**: một CTA mỗi màn, sao đánh giá |
| `sun-500` | `#E09E12` | Hover accent |
| `sun-700` | `#8A5D00` | Chữ trên nền `sun-50/100` |
| `stone-0` | `#FFFFFF` | Nền card |
| `stone-50` | `#F7F8F6` | Nền trang |
| `stone-100` | `#EEF0EC` | Nền input, skeleton |
| `stone-200` | `#DDE1DB` | Viền |
| `stone-400` | `#9AA39B` | Placeholder, icon trang trí |
| `stone-600` | `#5B665E` | Chữ phụ |
| `stone-900` | `#1A2620` | Chữ chính |
| `red-50` / `red-600` | `#FDEDEC` / `#C8372D` | Nền lỗi / lỗi, xoá |
| `blue-50` / `blue-600` | `#EAF1FC` / `#2563C9` | Nền thông tin / thông tin |

### 1.2 Token ngữ nghĩa (dùng trong code)

| Token | Sáng (MVP) | Tối (để dành) | Dùng cho |
|---|---|---|---|
| `background` | `stone-50` | `#0F1712` | Nền trang |
| `surface` | `stone-0` | `#16211A` | Card, sheet, dialog |
| `foreground` | `stone-900` | `#E8EEE9` | Chữ chính |
| `muted` | `stone-100` | — | Nền input, skeleton |
| `muted-foreground` | `stone-600` | `#9DAAA0` | Chữ phụ, metadata |
| `border`, `input` | `stone-200` | `#2A3830` | Viền |
| `placeholder` | `stone-400` | — | Placeholder, icon trang trí. **Không dùng cho chữ mang thông tin** |
| `primary` / `primary-hover` / `primary-foreground` | `forest-600` / `forest-700` / `#FFFFFF` | `forest-400` / — / `forest-900` | Nút chính, link, tab đang chọn |
| `accent` / `accent-hover` / `accent-foreground` | `sun-400` / `sun-500` / `forest-900` | `sun-400` / — / `forest-900` | Một CTA mỗi màn |
| `ai-surface` / `ai-border` / `ai-foreground` | `sun-50` / `sun-300` / `sun-700` | `#2A2412` / `#6B5418` / — | Khối và nhãn AI |
| `success` | `forest-600` | — | Trạng thái thành công |
| `success-surface` / `success-foreground` | `forest-50` / `forest-700` | — | Nhãn "Đã xác minh" |
| `warning` / `warning-surface` | `sun-700` / `sun-50` | — | Cảnh báo không chặn (trùng giờ, sắp hết lượt AI) |
| `selected-surface` / `selected-foreground` | `forest-100` / `forest-800` | — | Chip, ngày đang chọn |
| `destructive` / `destructive-surface` | `red-600` / `red-50` | `#F0675E` / — | Lỗi, xoá |
| `info` / `info-surface` | `blue-600` / `blue-50` | `#6EA0F0` / — | Thông tin |
| `ring` | `forest-600` | `forest-300` | Vòng focus |
| `scrim` | `rgba(0,0,0,.4)` | — | Lớp tối sau dialog, bottom sheet |

### 1.3 Kiểm tra tương phản
Tính bằng công thức độ sáng tương đối của WCAG 2.2 (script Python chạy ngày 04/12/2026, kết quả làm tròn 2 chữ số). Ngưỡng: chữ thường ≥ 4,5:1; chữ lớn (≥ 18,66 px đậm hoặc ≥ 24 px) và icon có nghĩa ≥ 3:1.

| Chữ / nền | Tỷ lệ | Kết quả | Dùng ở |
|---|---|---|---|
| `foreground` / `background` | 14,69:1 | Đạt | Mọi trang |
| `foreground` / `surface` | 15,65:1 | Đạt | Card |
| `muted-foreground` / `background` | 5,62:1 | Đạt | Metadata |
| `muted-foreground` / `surface` | 5,99:1 | Đạt | Metadata trong card |
| `muted-foreground` / `muted` | 5,22:1 | Đạt | Chữ trong input, skeleton có chữ |
| `primary-foreground` / `primary` | 6,12:1 | Đạt | Nút primary |
| `primary-foreground` / `primary-hover` | 8,18:1 | Đạt | Nút primary khi hover |
| `primary` / `surface` | 6,12:1 | Đạt | Link, nút secondary |
| `primary` / `background` | 5,75:1 | Đạt | Link trên nền trang |
| `success-foreground` / `success-surface` | 7,48:1 | Đạt | Nhãn "Đã xác minh" |
| `selected-foreground` / `selected-surface` | 8,74:1 | Đạt | Chip đã chọn |
| `accent-foreground` / `accent` | 7,88:1 | Đạt | CTA vàng |
| `accent-foreground` / `accent-hover` | 6,06:1 | Đạt | CTA vàng khi hover |
| `ai-foreground` / `ai-surface` | 5,44:1 | Đạt | Khối AI, nhãn AI, cảnh báo (`warning` / `warning-surface` cùng giá trị) |
| `ai-foreground` / `sun-100` | 4,96:1 | Đạt | Để dành (nền nhãn AI đậm hơn nếu cần) |
| `destructive` / `surface` | 5,20:1 | Đạt | Chữ lỗi dưới ô |
| `destructive` / `destructive-surface` | 4,58:1 | Đạt (sát ngưỡng) | Khối lỗi. Không giảm cỡ chữ dưới 14 px |
| `#FFFFFF` / `destructive` | 5,20:1 | Đạt | Nút xoá |
| `info` / `info-surface` | 4,99:1 | Đạt | Khối thông tin |
| `#FFFFFF` / màu ngày 1–5 | 5,18–6,12:1 | Đạt | Số trên marker ngày |
| `#FFFFFF` / `accent` | 1,78:1 | **Cấm** | — |
| `placeholder` / `surface` | 2,60:1 | **Không dùng cho chữ mang thông tin** | Chỉ placeholder, icon trang trí |
| `placeholder` / `background` | 2,44:1 | **Như trên** | — |

### 1.4 Màu dữ liệu
Màu theo ngày (dùng cho chip ngày, marker sau MVP): Ngày 1 `#1F6F4A` · Ngày 2 `#2563C9` · Ngày 3 `#C2410C` · Ngày 4 `#7C3AED` · Ngày 5 `#0E7490` · Ngày 6+ lặp lại. Luôn kèm số ngày bằng chữ, không phân biệt chỉ bằng màu.

## 2. Chữ
- **Font:** `Be Vietnam Pro` (Google Fonts, đủ dấu tiếng Việt), weight 400/500/600/700. Fallback `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- Số liệu (giá, giờ, khoảng cách): `font-variant-numeric: tabular-nums`.
- Ô nhập trên điện thoại tối thiểu 16 px để iOS Safari không tự phóng to.
- Không viết IN HOA câu dài; chỉ dùng cho nhãn ≤ 3 từ.

| Token | Cỡ / dòng (px) | Weight | Dùng cho |
|---|---|---|---|
| `display` | 36/44 (điện thoại 30/38) | 700 | Hero trang chủ |
| `h1` | 28/36 (điện thoại 24/32) | 700 | Tiêu đề trang |
| `h2` | 22/30 | 600 | Tiêu đề khối, tên ngày |
| `h3` | 18/26 | 600 | Tiêu đề card |
| `body-lg` | 16/24 | 400 | Nội dung chính, ô nhập |
| `body` | 14/22 | 400 | Nội dung phụ, bảng |
| `label` | 14/20 | 500 | Nhãn form, nút |
| `caption` | 12/16 | 500 | Nhãn nhỏ, metadata |

## 3. Khoảng cách & bố cục
- **Thang spacing (bội 4):** `0, 1=4, 2=8, 3=12, 4=16, 5=20, 6=24, 8=32, 10=40, 12=48, 16=64` px, trùng thang mặc định của Tailwind.
- **Lề trang:** điện thoại 16 · tablet 24 · máy tính 32 px. Khung tối đa 1200 px; nội dung đọc (form, chi tiết) tối đa 720 px.
- **Breakpoint:** `sm 640` · `md 768` · `lg 1024` · `xl 1280` px.
- **Vùng chạm** ≥ 44 × 44 px, cách nhau ≥ 8 px.
- **Trang chuyến đi (S07):** điện thoại dùng tab; từ `lg` chia 2 cột 7/12 (lịch trình) và 5/12 (chi phí + bình luận, dính khi cuộn).

## 4. Bo góc, viền, bóng, lớp

| Token | Giá trị | Dùng cho |
|---|---|---|
| `radius-sm` | 8 px | Input, nhãn |
| `radius-md` | 12 px | Nút, dropdown |
| `radius-lg` | 16 px | Card, sheet |
| `radius-xl` | 24 px | Hero, dialog lớn |
| `radius-full` | 9999 px | Chip, avatar |
| `shadow-sm` | `0 1px 2px rgba(16,40,28,.06)` | Card tĩnh |
| `shadow-md` | `0 4px 12px rgba(16,40,28,.08)` | Card hover, dropdown, thanh dính đáy |
| `shadow-lg` | `0 12px 32px rgba(16,40,28,.12)` | Dialog, bottom sheet |
| `overlay` | `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.65) 100%)` | Chữ trên ảnh |

Lớp (z-index): `base 0 · sticky 10 · header 20 · dropdown 30 · sheet 40 · modal 50 · toast 60`.

## 5. Chuyển động
- Thời lượng: `fast 120ms` (hover, nhấn) · `base 200ms` (mở/đóng, tab) · `slow 320ms` (sheet, chuyển trang).
- Easing: `ease-out` khi xuất hiện, `ease-in` khi biến mất; sheet và dialog dùng `cubic-bezier(.2,.8,.2,1)`.
- Dùng CSS transition và `tailwindcss-animate` có sẵn của shadcn/ui; không thêm thư viện chuyển động. *(Bản nháp cũ đề xuất thư viện `motion`; bỏ vì chưa có trong stack đã chốt [DEC: D0.2].)*
- `prefers-reduced-motion: reduce`: tắt dịch chuyển, chỉ giữ fade.
- Chờ AI: skeleton đúng hình kết quả + thông điệp đổi mỗi 3 giây. Không spinner trơn quá 1 giây, không thanh % giả (T-6).

## 6. Icon
- Chỉ `lucide-react`, nét 1,75, cỡ 16/20/24.
- Icon danh mục POI cố định:

| Danh mục | Key | Icon |
|---|---|---|
| Tham quan | `sightseeing` | `Landmark` |
| Thiên nhiên | `nature` | `Mountain` |
| Biển | `beach` | `Waves` |
| Ăn uống | `food` | `UtensilsCrossed` |
| Cà phê | `cafe` | `Coffee` |
| Lưu trú | `stay` | `BedDouble` |
| Mua sắm / chợ | `shopping` | `ShoppingBag` |
| Văn hoá / tâm linh | `culture` | `Church` |
| Vui chơi / về đêm | `nightlife` | `Sparkles` |

- Icon trạng thái: đã xác minh `BadgeCheck`, AI `Sparkles`, chưa xác minh `CircleHelp`, cảnh báo `TriangleAlert`, lỗi `CircleAlert`.

## 7. Ánh xạ sang code
- Khai báo token ngữ nghĩa là CSS variables trong `src/styles/globals.css` (định dạng HSL theo quy ước shadcn/ui), map trong `tailwind.config`: `colors.primary = 'hsl(var(--primary))'`…
- Tên biến = tên token có tiền tố `--`: `--primary`, `--ai-surface`, `--success-foreground`…
- Bảng màu gốc chỉ nằm trong file token; component chỉ dùng class ngữ nghĩa (`bg-primary`, `text-muted-foreground`, `border-border`…).
- `borderRadius`: `sm 8 / md 12 / lg 16 / xl 24`. `fontFamily.sans = ['"Be Vietnam Pro"', ...fallback]`.
- Prototype dùng `docs/02-design/prototype/tokens.css`, sinh từ `design-tokens.json` bằng `prototype/build-tokens.py`; không chép tay.

## Bàn giao
- **Components / Prototype:** chỉ dùng token ngữ nghĩa ở §1.2.
- **GĐ4:** sinh `globals.css` và `tailwind.config` từ `design-tokens.json`; thêm axe-core vào kiểm thử (NFR-09).
- Đổi màu chủ đạo, font hoặc thang spacing phải ghi `decision-log.md`.
