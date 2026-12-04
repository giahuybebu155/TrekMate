# Module: User Stories + Acceptance Criteria

Chủ đề chia yêu cầu thành **các story vừa một sprint**, mỗi story có acceptance criteria kiểm thử được. Đây là đơn vị công việc agent code nhận ở Giai đoạn 4.

## Mục tiêu

Mỗi story đủ để agent code làm một mình: biết người dùng là ai, muốn gì, trên màn nào, đọc/ghi dữ liệu nào, gọi function nào, và khi nào thì xong (AC). Không phải mở lại Discovery hay Design để đoán.

## Đầu vào

- `01-prd.md` (FR, BR, NFR, vai trò), `02-use-cases.md` (luồng chính, thay thế, ngoại lệ).
- `docs/01-discovery/02-personas.md` (Pn, JTBD-n).
- `docs/02-design/04-screens.md` (Snn, route, trạng thái, chữ nguyên văn), `03-components.md` (C-…).
- `04-data-model.md`, `05-ai-contract.md`, `06-functions.md` (nếu đã có; nếu chưa, ghi tên dự kiến và sửa khi các file đó xong).

## Đầu ra: `03-user-stories.md`

```markdown
---
topic: User Stories
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# User Stories

## TL;DR

## Tổng quan
| ID | Story (tóm tắt) | Epic | FR | Màn hình | Ưu tiên | Điểm | Sprint | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| US-01 | | EP-M1 | FR-01 | S02 | Must | 3 | SP-1 | Ready / Chờ PG-n |

## EP-Mn: <Tên module>

### US-nn: <Tên ngắn>
**Là** <vai trò / Pn>, **tôi muốn** <việc>, **để** <kết quả> (JTBD-n).

- **Truy vết:** FR-… · UC-… · F-Mn-nn
- **Màn hình:** Snn (route `/…`) · Component: C-…
- **Dữ liệu:** đọc `collection` (trường…), ghi `collection` (trường…)
- **Function:** `tênFunction` (nếu có)
- **Phụ thuộc:** US-… phải xong trước
- **Điểm:** 1 / 2 / 3 / 5 / 8

**Acceptance criteria**
- **AC-nn.1** (đường chính) — Given … When … Then …
- **AC-nn.2** (lỗi/biên) — Given … When … Then hiện `<chữ nguyên văn>` …
- **AC-nn.3** (quyền) — Given người dùng không phải chủ chuyến When … Then bị từ chối …

**Ngoài phạm vi story:** (để tránh agent làm thừa)
**Ghi chú cho GĐ4:** test gợi ý (unit / emulator Rules / e2e), dữ liệu mẫu cần seed.

## Definition of Ready
(trích product-contract.md §6, thêm quy tắc riêng nếu PO yêu cầu)
```

## Quy tắc

- **INVEST:** độc lập nhất có thể, thương lượng được, có giá trị, ước lượng được, nhỏ (≤ 8 điểm và vừa một sprint 1 tuần), kiểm thử được. Story > 8 điểm phải chia.
- **Chia theo lát dọc** (một phần giá trị chạy từ giao diện đến dữ liệu), không theo tầng ("làm UI", "làm API" là task, không phải story). Ngoại lệ: story nền tảng (khởi tạo Firebase, CI, seed dữ liệu) được phép, epic `EP-0`, vai trò "đội phát triển".
- Câu "Là… tôi muốn… để…" dùng vai trò hoặc persona thật trong `02-personas.md`, phần "để" gắn JTBD-n. Không viết "Là người dùng, tôi muốn có nút…".
- AC theo `product-contract.md` §3: Given/When/Then, giá trị cụ thể, chữ nguyên văn từ `04-screens.md`. Mỗi trạng thái empty và error của màn hình trong story có một AC.
- Story đụng dữ liệu người khác (chuyến, bình luận, đánh giá) có AC quyền khớp ma trận quyền trong `04-data-model.md`.
- Story gọi AI có AC cho: kết quả hợp lệ, POI ngoài danh sách bị gắn `unverified`, AI lỗi/quá thời gian, hết lượt. Lấy hành vi từ `05-ai-contract.md`, không tự đặt.
- Điểm (story point) là ước lượng tương đối Fibonacci của agent, gắn `[PROP]`; đội có thể sửa khi planning.
- Câu hỏi giai đoạn trước còn mở (ví dụ ai được bình luận) thì story ghi giả định đang dùng (A-n) và trạng thái `Chờ G-n`; vẫn viết đủ AC theo giả định đó để không chặn sprint.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- Story nào phải có trong bản demo đầu tiên, dù chưa hoàn hảo?
- Có story nào PO sẵn lòng cắt nếu sprint trễ?
- Hành vi nào trong AC đang là đoán của agent và cần PO xác nhận trước khi code?

## Viết V1

- Bắt đầu từ epic có luồng trái tim (thường là M3 sinh lịch AI), rồi M7 lưu/sửa, M10 lát cắt chia sẻ, M1, M5 (Admin seed), M2, M4, bình luận chuyến đi.
- Thêm `EP-0` nền tảng: khởi tạo dự án, Firebase + emulator, CI chạy test Rules, seed POI.
- Mỗi FR MVP ít nhất một story; mỗi story 3–6 AC.

## Kiểm tra trước khi xong

- [ ] Mọi FR MVP có ít nhất một US; mọi US có FR.
- [ ] Mọi màn MVP xuất hiện trong ít nhất một US.
- [ ] Mỗi US có AC đường chính + AC lỗi/biên; US đụng dữ liệu người khác có AC quyền.
- [ ] Không AC nào có tính từ mơ hồ; chữ người dùng thấy lấy từ `04-screens.md`.
- [ ] Không US nào > 8 điểm.
- [ ] Tên trường, collection, function có trong file tương ứng.
