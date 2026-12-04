# Module: Backlog

Chủ đề xếp user story vào **các sprint 1 tuần** [DEC: D8], có mục tiêu sprint, phụ thuộc và Definition of Done.

## Mục tiêu

Đội và agent code biết tuần này làm story nào, theo thứ tự nào, và cuối tuần demo được gì. Backlog là cầu nối trực tiếp sang Giai đoạn 4.

## Đầu vào

- `03-user-stories.md` (US, điểm, phụ thuộc, ưu tiên), `01-prd.md` (MoSCoW, NFR).
- `docs/01-discovery/06-journey-features.md` (RICE để xếp thứ tự trong cùng mức ưu tiên), `07-roadmap.md` (Now/Next/Later, phụ thuộc tiến độ), `05-blueprint.md` (phụ thuộc kỹ thuật).
- `decision-log.md` (D8 sprint 1 tuần, Q5 seed POI), `po-answers.md` (nguồn lực, hạn chót nếu có).

## Đầu ra: `07-backlog.md`

```markdown
---
topic: Backlog
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# Backlog

## TL;DR
(số sprint đến MVP, năng lực/sprint giả định, rủi ro tiến độ lớn nhất)

## 1. Giả định năng lực
| Mục | Giá trị | Nguồn |
|---|---|---|
| Độ dài sprint | 1 tuần | [DEC: D8] |
| Năng lực/sprint | n điểm | [PROP] / [STK] |
| Ngày bắt đầu SP-1 | | [TBD] nếu chưa có |

## 2. Thứ tự và phụ thuộc
Mermaid `flowchart` các US có phụ thuộc, hoặc bảng US → phải xong trước.

## 3. Sprint
### SP-0: Nền tảng
- **Mục tiêu sprint:** (một câu, kết quả demo được)
| US | Tên | Điểm | Phụ thuộc | Trạng thái |
|---|---|---|---|---|
- **Demo cuối sprint:** người xem thấy gì.
- **Rủi ro:**

### SP-1 …

## 4. Product backlog còn lại
Story MVP chưa xếp sprint (Could, hoặc chờ PG-n), rồi story Sau MVP (một dòng mỗi story).

## 5. Definition of Done
- Code merge vào nhánh chính qua PR; CI xanh.
- Test cho mọi AC của story; test emulator cho các dòng quyền liên quan.
- Giao diện khớp `docs/02-design/04-screens.md`, đạt kiểm tra khả năng truy cập của GĐ2.
- Không secret trong client; NFR liên quan đã đo (nếu story có NFR).
- Cập nhật trạng thái story trong `03-user-stories.md`.

## 6. Nghi lễ Scrum (tối giản)
Planning đầu tuần, demo + retro cuối tuần; ai làm PO, ai duyệt PR.

## Bàn giao
- Giai đoạn 4: làm từng sprint theo thứ tự; mỗi story một nhánh/PR; DoD là điều kiện merge.
- Giai đoạn 5: mục tiêu sprint và demo là khung trình bày tiến độ.
```

## Quy tắc

- **Mỗi sprint có một mục tiêu demo được**, không phải danh sách việc.
- Thứ tự tôn trọng phụ thuộc kỹ thuật trong `07-roadmap.md` và `05-blueprint.md` (ví dụ dữ liệu POI seed trước khi demo AI; Auth và Rules trước dữ liệu người dùng). Không xếp US trước US mà nó phụ thuộc.
- Tổng điểm mỗi sprint ≤ năng lực giả định. Năng lực chưa có thì ghi `[PROP]` và nói rõ cách đội sửa sau sprint đầu (dùng velocity thực tế).
- Must trước Should trước Could; trong cùng mức, theo RICE rồi theo phụ thuộc.
- `SP-0` gồm story nền tảng `EP-0` (khởi tạo repo, Firebase + emulator, CI, cấu trúc thư mục, seed tối thiểu).
- **Không khoá sprint khi phạm vi chưa duyệt:** sprint có story `Chờ PG-n` hoặc phạm vi MVP chưa được PO duyệt thì trạng thái sprint là `dự kiến`, không phải `committed` (SKILL.md, "Trước khi viết").
- Ngày tháng chỉ ghi khi có căn cứ (lịch đồ án, PO cho biết). Không suy ra hạn chót từ lịch cũ đã bị thay.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- Có hạn chót nào (bảo vệ đồ án, demo giữa kỳ) mà MVP phải kịp?
- Đội có bao nhiêu người code mỗi tuần, hay chủ yếu là agent?
- Story nào PO muốn demo sớm nhất để lấy phản hồi?

## Viết V1

- SP-0 nền tảng, rồi xếp theo luồng trái tim: dữ liệu POI → sinh lịch → lưu/sửa → chia sẻ, M1 song song từ sớm; M2, M4, bình luận chuyến đi sau.
- Năng lực mặc định `[PROP]` và ghi rõ là giả định.

## Kiểm tra trước khi xong

- [ ] Mọi US Must/Should MVP nằm trong đúng một sprint hoặc trong mục "còn lại" có lý do.
- [ ] Không phụ thuộc nào bị đảo thứ tự.
- [ ] Mỗi sprint có mục tiêu và demo.
- [ ] Không sprint nào vượt năng lực giả định.
- [ ] DoD có test AC, test Rules, kiểm tra khả năng truy cập.
