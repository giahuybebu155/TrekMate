# Module: Use Cases

Chủ đề mô tả **tương tác giữa tác nhân và hệ thống theo từng bước**, gồm luồng chính, luồng thay thế và ngoại lệ.

## Mục tiêu

Chỉ ra mọi nhánh mà code phải xử lý: thành công, người dùng huỷ, dữ liệu sai, mạng lỗi, AI lỗi, không có quyền. User story chia nhỏ việc; use case giữ bức tranh đầy đủ của một mục tiêu để không sót nhánh lỗi.

## Đầu vào

- `docs/02-design/05-flows.md` (FLn: điểm quyết định, đường lỗi), `04-screens.md` (Snn, trạng thái).
- `01-prd.md` (FR, vai trò, BR), `04-data-model.md` (tên collection), `05-ai-contract.md` (hành vi AI khi lỗi).
- Nếu GĐ2 chưa có đầu ra: `docs/02-design/sources/prior-ux-flows.md` với `⚠ luồng tạm`.

## Đầu ra: `02-use-cases.md`

```markdown
---
topic: Use Cases
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# Use Cases

## TL;DR

## Tổng quan
| ID | Use case | Tác nhân chính | FR | Luồng (FLn) | Màn hình | Phạm vi |
|---|---|---|---|---|---|---|
| UC-01 | | Người dùng | FR-… | FL1 | S05, S06 | MVP |

## Sơ đồ (tuỳ chọn)
Mermaid `flowchart` cho tác nhân ↔ use case.

## UC-nn: <Tên, động từ + tân ngữ>
- **Tác nhân:** chính / phụ (Gemini, Google Places, email…).
- **Mục tiêu:** (gắn JTBD-n)
- **Tiền điều kiện:** (đăng nhập, có POI seed cho điểm đến…)
- **Kích hoạt:**
- **Luồng chính:**
  1. Người dùng …
  2. Hệ thống … (ghi function/collection khi có)
- **Luồng thay thế:**
  - 3a. <điều kiện> → <bước>, quay lại bước n.
- **Ngoại lệ:**
  - E1. <lỗi> → thông điệp `<chữ nguyên văn>` + hành động.
- **Hậu điều kiện:** thành công / thất bại (dữ liệu nào đã ghi, đã trừ lượt hay chưa).
- **Quy tắc:** BR-…
- **NFR liên quan:** NFR-…
```

## Quy tắc

- Mỗi luồng FLn MVP có ít nhất một UC. Mỗi đường lỗi trong FLn có mặt trong ngoại lệ của UC.
- Tên UC là mục tiêu của tác nhân ("Tạo chuyến đi bằng AI"), không phải màn hình ("Màn S05").
- Bước hệ thống nói **cái gì** xảy ra, tham chiếu function hoặc collection bằng tên, không viết code.
- Hậu điều kiện thất bại phải nói rõ trạng thái dữ liệu: có ghi dở không, có trừ lượt AI không, có thể thử lại không. Đây là chỗ hay sinh bug nhất.
- Ngoại lệ chung (mất mạng, phiên hết hạn, lỗi không rõ) ghi một lần trong mục "Ngoại lệ dùng chung" và tham chiếu, không lặp.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- AI trả lỗi giữa chừng thì người dùng có bị trừ lượt không?
- Hai thiết bị cùng sửa một chuyến thì bản nào thắng?
- Admin ẩn một POI đang nằm trong chuyến đã lưu thì chuyến đó hiển thị gì?

## Viết V1

- Một UC cho mỗi FLn MVP. Gộp các thao tác CRUD đơn giản của Admin vào một UC "Quản lý POI".
- Ưu tiên chi tiết cho UC của luồng trái tim (sinh lịch AI, lưu, chia sẻ); UC phụ có thể chỉ có luồng chính và ngoại lệ.

## Kiểm tra trước khi xong

- [ ] Mọi FLn MVP có UC; mọi UC có FR.
- [ ] Mỗi UC có ít nhất một ngoại lệ với thông điệp và hành động.
- [ ] Hậu điều kiện thất bại nói rõ trạng thái dữ liệu.
- [ ] Tên collection, function khớp `04-data-model.md`, `06-functions.md`.
