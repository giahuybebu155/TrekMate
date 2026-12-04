# Module: AI Contract

Chủ đề đặc tả **hợp đồng giữa TrekMate và Gemini**: đưa gì vào, nhận gì ra, kiểm tra thế nào, xử lý lỗi và chi phí ra sao. Đây là chỗ rủi ro R1 (AI bịa địa điểm) được khoá bằng quy tắc.

## Mục tiêu

Agent code viết được function sinh lịch và bộ kiểm tra đầu ra mà không phải tự nghĩ prompt, schema hay cách xử lý khi AI trả sai. Mọi hành vi AI mà user story nhắc tới phải có ở đây.

## Đầu vào

- `decision-log.md`: **D4** (Firestore là nguồn POI chính, Places bổ sung), **D5** (Gemini chỉ chọn POI trong danh sách ứng viên; điểm ngoài danh sách phải gắn `unverified`), D3 (VNĐ nguyên), Q1 (chia đều/người).
- `01-prd.md` (FR sinh lịch, tạo lại một ngày; NFR thời gian, tỷ lệ verified, chi phí API), `04-data-model.md` (`Poi`, `Trip`, `ItineraryItem`…).
- `docs/01-discovery/05-blueprint.md` (rủi ro R1, R2, R6), `07-roadmap.md` (KPI chất lượng AI).
- `docs/02-design/04-screens.md` (chữ cho trạng thái chờ, lỗi, nhãn verified/unverified).
- Tài liệu Gemini API chính thức: structured output / JSON schema, giới hạn token, model hiện hành, quota. **Tra khi chạy**, ghi `[DOC: web – ai.google.dev, <tháng/năm>]`.

## Đầu ra: `05-ai-contract.md`

````markdown
---
topic: AI Contract
status: draft
sources: [...]
updated: dd/mm/yyyy
---

# AI Contract – Gemini

## TL;DR

## 1. Các tác vụ AI
| ID tác vụ | Mục đích | FR | Function gọi | Khi nào gọi |
|---|---|---|---|---|
| generate-trip | Sinh lịch cả chuyến | FR-… | `generateItinerary` | Người dùng gửi form |
| regenerate-day | Tạo lại một ngày | FR-… | `regenerateDay` | |

## 2. Cấu hình
| Mục | Giá trị | Nguồn |
|---|---|---|
| Model | `<tên model>` (đọc từ biến cấu hình, không ghim trong code) | [DOC: web – …, mm/yyyy] |
| Chế độ đầu ra | JSON theo schema | [DOC: web – …] |
| Nhiệt độ, max output tokens | | [PROP] |
| Timeout mỗi lần gọi | | NFR-… |

## 3. Đầu vào
### 3.1 Dữ liệu người dùng (đã validate trước khi gọi)
Kiểu `TripRequest` trong `04-data-model.md`.

### 3.2 Danh sách POI ứng viên
- Lấy từ `pois` theo điểm đến, chỉ POI đang hiển thị; lọc theo sở thích và mức ngân sách.
- Số lượng tối đa gửi vào prompt và cách chọn khi vượt (ưu tiên gì).
- Trường gửi cho AI (chỉ trường cần để chọn và xếp lịch: `poiId`, tên, danh mục, toạ độ, giờ mở cửa, giá tham khảo, thời gian tham quan gợi ý). Không gửi dữ liệu cá nhân của người dùng.
- Không đủ ứng viên (ít hơn ngưỡng) → không gọi AI; trả lỗi `not-enough-pois` (xem §6).

### 3.3 Prompt
Khung prompt (system + user), viết nguyên văn, có chỗ thay biến `{…}`. Nêu rõ trong prompt:
- Chỉ dùng `poiId` có trong danh sách ứng viên.
- Được đề xuất tối đa N điểm ngoài danh sách, khi đó `poiId = null` và `source = "ai_suggested"`.
- Ràng buộc: số ngày, nhịp độ (số điểm/ngày), giờ mở cửa, mức ngân sách, tiền là số nguyên VNĐ.
- Ngôn ngữ đầu ra tiếng Việt.

## 4. Đầu ra
### 4.1 JSON Schema gửi cho Gemini
```json
{ "type": "object", "properties": { "days": { "type": "array", ... } }, "required": [...] }
```
### 4.2 Ánh xạ sang Data Model
Bảng: trường AI trả → trường `ItineraryItem`/`Trip`. Trường nào server tự tính (chi phí tổng, chi phí/người, thứ tự, `verified`) thì **không** lấy từ AI.

## 5. Kiểm tra sau khi nhận (server)
| # | Kiểm tra | Nếu sai |
|---|---|---|
| V1 | Parse JSON + đúng schema (Zod) | thử lại theo §6 |
| V2 | Mọi `poiId` khác null thuộc tập ứng viên đã gửi | coi là ngoài danh sách: `poiId = null`, `verified = false` |
| V3 | Đúng số ngày, mỗi ngày trong khoảng số điểm theo nhịp độ | thử lại / cắt bớt [PROP] |
| V4 | Không trùng POI trong cùng chuyến | bỏ bản trùng |
| V5 | Số điểm ngoài danh sách ≤ N | bỏ phần dư |
| V6 | Chi phí là số nguyên ≥ 0 | server tính lại từ dữ liệu POI |

`verified = true` **chỉ** do server gán khi `poiId` hợp lệ; không tin cờ do AI trả.

## 6. Lỗi, thử lại, giới hạn
| Tình huống | Hành vi | Có trừ lượt? | Mã lỗi trả client | Chữ người dùng thấy |
|---|---|---|---|---|
| Sai schema lần 1 | thử lại 1 lần | | | |
| Sai schema sau thử lại | | | `ai-invalid-output` | `<từ 04-screens.md>` |
| Quá thời gian | | | `ai-timeout` | |
| Hết lượt trong ngày | không gọi AI | ✗ | `quota-exceeded` | |
| Không đủ POI | không gọi AI | ✗ | `not-enough-pois` | |

## 7. Chi phí và cache
- Rate limit theo người dùng (lượt/ngày, múi giờ) — BR-…
- Cache theo hash của đầu vào đã chuẩn hoá + phiên bản danh sách ứng viên; thời gian sống.
- Ghi log mỗi lần gọi: uid, tác vụ, thời gian, số token (nếu API trả), kết quả kiểm tra, tỷ lệ verified. Không ghi nội dung prompt có dữ liệu cá nhân.

## 8. Bộ kiểm thử hợp đồng (cho GĐ4)
Danh sách tình huống với đầu vào mẫu và kết quả mong đợi, chạy bằng **phản hồi Gemini giả** (fixture), không gọi API thật trong CI:
| # | Tình huống | Fixture phản hồi | Kết quả mong đợi |
|---|---|---|---|
| T1 | Hợp lệ, toàn POI trong danh sách | | 100% verified |
| T2 | Có `poiId` không tồn tại | | item đó `verified=false` |
| T3 | JSON hỏng | | thử lại rồi `ai-invalid-output` |

## Giả định

## Bàn giao
- Functions: `generateItinerary`, `regenerateDay` dùng đúng §3–§7.
- Giai đoạn 4: JSON Schema + Zod; fixture §8 thành test; biến cấu hình model.
- Giai đoạn 5: tỷ lệ verified và thời gian p95 từ log §7 là số liệu demo.
````

## Quy tắc

- **D5 là bất biến:** AI chọn, server xác minh. Không có đường nào để một item có `verified = true` mà `poiId` không thuộc tập ứng viên.
- **AI không tính tiền và không quyết định quyền.** Chi phí, chi phí/người, cờ verified, thứ tự lưu do server tính từ dữ liệu.
- **Không ghim tên model hay giới hạn từ trí nhớ.** Tra tài liệu chính thức, ghi ngày tra; để model là biến cấu hình.
- **Prompt là đặc tả, viết nguyên văn.** Đổi prompt là đổi hợp đồng: tăng phiên bản (`promptVersion`) và lưu phiên bản vào chuyến được sinh ra.
- Chữ người dùng thấy cho lỗi và trạng thái chờ lấy từ `04-screens.md`; thiếu thì `[chữ: chờ GĐ2]`.
- Hạn lượt miễn phí khi ranh giới Free/Premium chưa chốt: dùng `[PROP]` và tham chiếu gap gốc; không đặt hạn Premium.
- Khoá Gemini chỉ ở function (Secret Manager); client không bao giờ gọi Gemini trực tiếp.

## Câu hỏi gợi ý (chỉ để suy nghĩ, xem elicitation.md)

- Tối đa bao nhiêu điểm "AI đề xuất – chưa xác minh" trong một chuyến thì vẫn chấp nhận được?
- Tạo lại một ngày có được đổi POI đã có ở ngày khác không?
- Hết lượt AI thì người dùng có thể tự xếp lịch bằng tay từ danh sách POI không?

## Viết V1

- Hai tác vụ: sinh cả chuyến, tạo lại một ngày. Các tác vụ AI khác chỉ thêm khi có FR.
- Viết đủ prompt, JSON Schema, bảng kiểm tra, bảng lỗi và ít nhất 6 tình huống kiểm thử.

## Kiểm tra trước khi xong

- [ ] D4, D5 được thực thi bằng kiểm tra phía server, không chỉ bằng lời dặn trong prompt.
- [ ] Mọi trường đầu ra ánh xạ được sang kiểu trong `04-data-model.md`.
- [ ] Mọi lỗi có mã, có hành vi trừ lượt, có chữ người dùng thấy.
- [ ] Có NFR tương ứng cho thời gian, tỷ lệ verified, số lần gọi/chuyến.
- [ ] Tên model và giới hạn có nguồn và ngày tra.
