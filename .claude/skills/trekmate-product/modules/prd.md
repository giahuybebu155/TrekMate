# Module: PRD

Chủ đề viết **Product Requirements Document**: sản phẩm MVP phải làm được gì (FR), tốt đến mức nào (NFR), theo quy tắc nào (BR), và không làm gì.

## Mục tiêu

Biến danh sách tính năng MVP của Giai đoạn 1 thành các yêu cầu đánh số, kiểm chứng được, là gốc cho use case, user story và backlog. Một người đọc PRD biết chính xác phạm vi bản phát hành đầu tiên.

## Đầu vào

- `docs/01-discovery/06-journey-features.md` (F-Mn-nn, MoSCoW, phạm vi MVP), `04-vision.md` (mục tiêu, nguyên tắc sản phẩm), `05-blueprint.md` (khối, phụ thuộc, rủi ro, ranh giới gói), `07-roadmap.md` (KPI-n, North Star).
- `docs/02-design/04-screens.md` (ràng buộc nhập liệu người dùng thấy), nếu có.
- `decision-log.md`: stack, nền tảng, D1–D8, Q1–Q5, phạm vi MVP.

## Đầu ra: `01-prd.md`

```markdown
---
topic: PRD
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# PRD – TrekMate MVP

## TL;DR

## 1. Mục tiêu bản phát hành
- Vấn đề giải quyết (PS-n), persona ưu tiên (Pn), job chính (JTBD-n).
- Tiêu chí thành công: North Star + KPI liên quan (trích `07-roadmap.md`).

## 2. Phạm vi
| Module | Trong MVP | Ghi chú |
|---|---|---|
| M3 | Đầy đủ | |
| M6 | Lát cắt F-M3-06 | ⚠ Chờ PO – PG-n (nếu chưa có DEC) |

### Ngoài phạm vi (Won't lần này)
Liệt kê rõ, kèm nguồn quyết định.

## 3. Vai trò người dùng
| Vai trò | Là ai | Xác định bằng | Làm được gì (tóm tắt) |
|---|---|---|---|
| Khách | Chưa đăng nhập | — | |
| Người dùng | Đã đăng nhập | Firebase Auth | |
| Chủ chuyến | Người tạo chuyến | `trip.ownerId == uid` | |
| Admin | Quản trị nội dung | custom claim `admin` | |

## 4. Yêu cầu chức năng (FR)
| ID | Yêu cầu ("Hệ thống phải…") | Tính năng | Vai trò | Ưu tiên | Phạm vi | Nguồn |
|---|---|---|---|---|---|---|
| FR-01 | | F-M1-01 | Khách | Must | MVP | [DEC: …] |

## 5. Quy tắc nghiệp vụ (BR)
| ID | Quy tắc | Áp dụng cho | Nguồn |
|---|---|---|---|
| BR-01 | Chi phí/người = tổng chi phí ước tính ÷ số người, làm tròn đến 1.000 ₫ | FR-… | [DEC: Q1] + [PROP] cách làm tròn |

## 6. Yêu cầu phi chức năng (NFR)
| ID | Nhóm | Yêu cầu đo được | Cách đo | Nguồn |
|---|---|---|---|---|
| NFR-01 | Hiệu năng | p95 sinh lịch 3 ngày ≤ 15 giây | log thời gian function | KPI-4 |

Nhóm: hiệu năng, độ tin cậy AI, bảo mật, chi phí vận hành, khả năng truy cập, tương thích trình duyệt/thiết bị, quan sát (log, alert).

## 7. Phụ thuộc bên ngoài & rủi ro
| Phụ thuộc / rủi ro | FR bị ảnh hưởng | Cách giảm | Nguồn |
|---|---|---|---|

## 8. Ghi chú mâu thuẫn đầu vào
Mâu thuẫn đã xử lý (bên nào thắng, vì sao) và mâu thuẫn đang chờ PO (PG-n).

## Giả định
| ID | Giả định | Nếu sai thì | Cách kiểm chứng |
|---|---|---|---|

## Bàn giao
- Use Cases, User Stories: mỗi FR MVP.
- Data Model: vai trò và BR quyết định ma trận quyền.
- Backlog: Ưu tiên MoSCoW giữ nguyên từ GĐ1.
- Giai đoạn 4: NFR thành test hiệu năng, cấu hình alert và kiểm tra trong CI.
- Giai đoạn 5: mục tiêu và KPI là căn cứ demo.
```

## Quy tắc

- **Một FR, một hành vi kiểm chứng được.** "Hệ thống phải cho phép chủ chuyến tạo lại một ngày" tốt hơn "Hệ thống hỗ trợ chỉnh sửa linh hoạt".
- FR viết theo hành vi người dùng thấy, không theo cách cài đặt. Cách cài đặt thuộc Data Model và Functions.
- Ưu tiên MoSCoW lấy từ `06-journey-features.md`; không tự đổi. RICE chỉ dùng để xếp sprint.
- Phạm vi MVP lấy từ `decision-log.md`. Lát cắt hoặc tính năng chỉ có trong file draft mà không có `[DEC]` thì vẫn viết FR nhưng gắn `⚠ Chờ PO – PG-n` (xem SKILL.md, "Mâu thuẫn ở đầu vào").
- Mỗi KPI chất lượng trong `07-roadmap.md` thành một NFR có ngưỡng và cách đo. Ngưỡng agent đề xuất gắn `[PROP]`.
- Ràng buộc chi phí 0 ₫ và "khoá API không ở client" là NFR bảo mật/chi phí, không phải ghi chú.
- Ranh giới Free/Premium chưa chốt thì FR ghi giới hạn của gói miễn phí như một BR có `[PROP]` và tham chiếu gap gốc; không viết FR cho Premium trong MVP.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- Một chuyến đi dài tối đa bao nhiêu ngày, tối đa bao nhiêu người?
- Người dùng miễn phí được sinh lịch AI bao nhiêu lần một ngày?
- Chuyến đã chia sẻ có sửa được không, và người xem link thấy bản mới nhất hay bản lúc chia sẻ?
- Xoá tài khoản thì chuyến, bình luận, đánh giá của người đó ra sao?

## Viết V1

- Một FR cho mỗi F-Mn-nn Must/Should MVP; tách thành nhiều FR khi tính năng có hơn một hành vi độc lập.
- BR lấy từ `decision-log.md` (Q1–Q5, D3, D5) và `05-blueprint.md`.
- NFR: một dòng cho mỗi KPI chất lượng, cộng bảo mật (Rules, secret), chi phí (rate limit, cache, budget alert), khả năng truy cập (WCAG 2.2 AA theo GĐ2).

## Kiểm tra trước khi xong

- [ ] Mọi F-Mn-nn Must/Should MVP có FR.
- [ ] Mọi FR có nguồn, ưu tiên, phạm vi.
- [ ] Mọi KPI chất lượng có NFR đo được.
- [ ] Không FR nào mâu thuẫn `decision-log.md`; mục chưa có DEC gắn `PG-n`.
- [ ] Không có tính từ mơ hồ trong FR, NFR.
