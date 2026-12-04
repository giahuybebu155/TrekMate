---
topic: Prototype
status: draft
sources: [design-tokens, DESIGN, 03-components, 04-screens, 05-flows, team-design-notes]
updated: 2026-12-04
---

# Prototype (GĐ2 V1)

> **Từ viết tắt trong file:** **Snn** = màn hình người dùng · **FLn** = luồng · **DoD** = Definition of Done, điều kiện hoàn thành · **MVP** = bản sản phẩm nhỏ nhất · **CSS** = định kiểu trang web. Đầy đủ: [bảng thuật ngữ](../../00-process/glossary.md).

## TL;DR
- 8 màn MVP chạy được bằng HTML + JavaScript thuần, không cần cài đặt: S01, S02, S05, S06, S07, S08, S09, S10.
- Đi được trọn 4 luồng: FL1 tạo chuyến, FL4 chỉnh sửa, FL7 chia sẻ, FL8 bình luận.
- Dữ liệu giả nằm trong [ngoặc vuông]; không gọi Firebase, Gemini, Google Maps.

## Cách mở
Mở `index.html` bằng trình duyệt (bấm đúp file, hoặc trên GitHub dùng chế độ xem file thô qua một trình xem HTML). Thu nhỏ cửa sổ về khoảng 375 px để xem đúng kích thước thiết kế chính. Thanh "Prototype · trạng thái" trên cùng mỗi màn chuyển giữa default, loading, empty, error, offline và các trạng thái riêng của màn (ví dụ `quota-out`, `regen-error`, `link-off`).

## Tệp
| Tệp | Nội dung |
|---|---|
| `tokens.css` | Biến CSS **sinh tự động** từ `../design-tokens.json` bằng `python3 build-tokens.py`. Không sửa tay |
| `proto.css` | Lớp component, chỉ dùng biến trong `tokens.css` (không có mã màu viết cứng) |
| `proto.js` | Phần dùng chung: thanh điều hướng, sheet, hộp xác nhận, tab, lịch theo ngày, chi phí, bình luận, dữ liệu giả |
| `Snn-*.html` | Mỗi màn một file, tên theo ID trong `04-screens.md` |

Icon trong prototype là bản vẽ tay theo nét của `lucide-react` để không thêm thư viện; code thật dùng `lucide-react`.

## Màn và trạng thái đã dựng
| Màn | Trạng thái xem được |
|---|---|
| S01 | default, loading, error, offline; `?guest=1` để thử nhánh chưa đăng nhập |
| S02 | đăng nhập / đăng ký / quên mật khẩu (`?mode=`); lỗi định dạng, mật khẩu yếu, email đã có, sai thông tin, bị khoá, mất mạng |
| S05 | 4 bước + lỗi từng bước; `quota-low`, `quota-out`, `few-pois`, loading, error |
| S06 | thông điệp đổi mỗi 3 giây rồi sang S07; error (không trừ lượt) |
| S07 | Bản nháp (`?status=draft`), Đã lưu (`?status=saved`); tạo lại một ngày, tạo lại cả chuyến, xoá, chia sẻ; loading, error, empty (bình luận), offline, quota-out, regen-error, 403, 404 |
| S08 | lên / xuống / xoá / thêm địa điểm, chi phí tính lại tạm thời; `invalid-time`, `save-error`, offline; hỏi khi huỷ có thay đổi |
| S09 | 3 tab; loading, empty, error |
| S10 | khách (nút "Đăng nhập để bình luận"), `?guest=0` đã đăng nhập, `link-off`, `link-off-while-viewing` |

## Chưa dựng ở V1
S03 Khám phá, S04 Chi tiết địa điểm + đánh giá, S13 Tài khoản, A01–A05 Quản trị, X01 dạng trang riêng (403 và 404 đã xem được trong S07). Kéo thả, "Chuyển sang ngày…", "Đổi giờ" ở S08 chỉ có trong đặc tả. Các link tới màn chưa dựng có `title` ghi rõ.

## Đã kiểm
Ngày 04/12/2026, chạy tự động bằng Playwright ở 375 px và 1280 px cho 13 trang và trạng thái: không có lỗi JavaScript. Chưa chạy axe-core; việc này để vòng sau.

## Điều kiện hoàn thành của prototype (T-3)
- [x] Mỗi màn có tên file đúng ID trong `04-screens.md` và thuộc MVP.
- [x] Đi được trọn FL1, FL4, FL7, FL8 và các nhánh lỗi chính.
- [x] `tokens.css` sinh từ `design-tokens.json`; không có mã màu viết cứng trong file màn.
- [x] Mỗi màn có loading, empty, error (khi áp dụng).
- [x] Chữ, số tiền và nhãn nhất quán giữa S07, S09, S10.
- [ ] Kiểm bàn phím đầy đủ và axe-core.
- [ ] PO bấm thử và duyệt.
