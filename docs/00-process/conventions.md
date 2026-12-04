# Quy ước tài liệu

> Áp dụng cho mọi tài liệu trong `docs/`. Quy tắc về bằng chứng và loại nguồn nằm ở `.claude/skills/_shared/synthesis-contract.md`, không lặp lại ở đây.

## Front matter

```yaml
---
topic: Problem            # tên chủ đề
status: draft             # draft | approved
sources: [scope, po-answers]   # tên file trong sources/ đã dùng
updated: 2026-11-16
---
```

## Mã định danh dùng ở Giai đoạn 1

| Loại | Mẫu | Ví dụ |
|---|---|---|
| Vấn đề | `PS-n` | PS-2 |
| Persona | `Pn` | P1 |
| Job | `JTBD-n` | JTBD-3 |
| Pain / Gain | `PAIN-n` / `GAIN-n` | PAIN-4 |
| Module sản phẩm | `Mn` | M3 |
| Giả định | `A-n` | A-3 |
| Quyết định | `D-n` | D-7 |
| Chỉ số | `KPI-n` | KPI-2 |

## Mã định danh dùng ở Giai đoạn 2

| Loại | Mẫu | Ví dụ |
|---|---|---|
| Màn hình người dùng / quản trị | `Snn` / `Ann` | S05, A02 |
| Luồng UX | `FLn` | FL1 |
| Component | `C-<Tên>` | C-PoiCard |
| Câu hỏi (gap) | `G-n` (GĐ1), `DG-n` (GĐ2) | DG-1 |

## Mã định danh dùng ở Giai đoạn 3

| Loại | Mẫu | Ví dụ |
|---|---|---|
| Yêu cầu chức năng / phi chức năng | `FR-nn` / `NFR-nn` | FR-07, NFR-03 |
| Quy tắc nghiệp vụ | `BR-nn` | BR-02 |
| Use case | `UC-nn` | UC-04 |
| Epic / User story | `EP-Mn` / `US-nn` | EP-M3, US-12 |
| Acceptance criterion | `AC-nn.m` | AC-12.3 |
| Sprint | `SP-n` | SP-1 |
| Câu hỏi (gap) | `PG-n` | PG-2 |

Chi tiết (collection, kiểu dữ liệu, tên function, mã lỗi) xem `.claude/skills/trekmate-product/product-contract.md` §1.

ID đã cấp không dùng lại cho thứ khác. Bỏ một mục thì gạch đi (`~~…~~`) và ghi lý do.

## Định dạng

- Tiếng Việt, giữ thuật ngữ tiếng Anh chuẩn (Persona, MVP, Job…).
- **Từ viết tắt:** mọi từ viết tắt và mã phải có trong [`glossary.md`](glossary.md). Mỗi file chủ đề có một dòng "Từ viết tắt trong file" ngay dưới tiêu đề, giải nghĩa ngắn các từ chính của file đó. Thêm từ mới vào `glossary.md` trước khi dùng.
- Tiền `1.250.000 ₫`, ngày `dd/mm/yyyy`, giờ `08:30`.
- Đầu file có **TL;DR** tối đa 5 dòng. Cuối file có **Bàn giao**: giai đoạn sau dùng phần nào.
- Ưu tiên bảng và gạch đầu dòng hơn đoạn văn dài.
