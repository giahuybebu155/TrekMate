---
topic: PRD
status: draft
sources: [06-journey-features, 05-blueprint, 07-roadmap, 02-personas, 04-vision, prior-research, prior-screens, prior-ux-flows, prior-DESIGN, decision-log, po-answers]
updated: 2026-12-04
---

# PRD – TrekMate MVP

> **Từ viết tắt trong file:** **PRD** (Product Requirements Document) = tài liệu yêu cầu sản phẩm · **MVP** = bản sản phẩm nhỏ nhất làm trước · **FR** = yêu cầu chức năng · **NFR** = yêu cầu phi chức năng (tốc độ, bảo mật, chi phí) · **BR** = quy tắc nghiệp vụ · **KPI** = chỉ số đo kết quả · **JTBD** = việc người dùng cần làm · **POI** = địa điểm · **PG-n** = câu hỏi chờ PO (Product Owner) · `[DEC]` quyết định đã duyệt, `[PROP]` đề xuất, `[INF]` suy luận. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- MVP cho P1 (nhóm bạn), P2 (tiết kiệm), P3 (cuối tuần): tạo lịch AI **chỉ từ POI đã kiểm duyệt**, xem chi phí/người, sửa, lưu, chia sẻ link chỉ xem, đánh giá địa điểm, bình luận dưới chuyến; Admin quản lý POI và người dùng.
- 28 FR MVP (1 Could), 13 BR, 13 NFR. Mọi FR truy về `F-Mn-nn` của `06-journey-features.md`.
- Hai lát cắt chi phí/người (FR-14) và link chia sẻ (FR-25, FR-26) thuộc MVP theo [DEC: D-MVP-slice] (PO duyệt 04/12/2026).
- Đầu vào đều là `draft`; GĐ2 chưa có đầu ra nên mọi màn hình là `⚠ màn hình tạm` (PG-2). Mức tin cậy chung: **trung bình**.

## 1. Mục tiêu bản phát hành

| Mục | Nội dung | Nguồn |
|---|---|---|
| Vấn đề giải quyết | PS-1 phân mảnh thông tin, PS-2 không tin lịch AI, PS-3 nhóm không chung kế hoạch và con số tiền, PS-4 người túi tiền thấp không thấy phương án rẻ | `01-problem.md` |
| Persona ưu tiên | P1 Nhóm trưởng Minh, P2 Lan đi tiết kiệm, P3 Tuấn cuối tuần | [DEC: D6] |
| Job chính | JTBD-1 chốt lịch nhóm, JTBD-2 biết tiền mỗi người, JTBD-3 gửi kế hoạch cho người chưa có tài khoản | `02-personas.md` |
| North Star | KPI-1 số chuyến **lưu và có ít nhất một lượt mở link chia sẻ** mỗi tuần, `[PROP]` ≥ 10/tuần trên môi trường demo | `07-roadmap.md` |
| Kết quả demo | P1 tạo lịch 3 ngày ở một điểm seed, thấy tiền/người, sửa, lưu, gửi link; người nhận mở không cần đăng nhập | [INF: from J1 + KPI-1] |

## 2. Phạm vi

| Module | Trong MVP | Tính năng | Ghi chú |
|---|---|---|---|
| M1 Tài khoản | Đầy đủ | F-M1-01, 02, 04; 03 (Could) | [DEC: D0.3 (sửa)] [DEC: Q2] |
| M2 Khám phá | Đầy đủ | F-M2-01, 02 | [DEC: D0.3 (sửa)] |
| M3 Lịch AI | Đầy đủ | F-M3-01…06 | Trái tim sản phẩm |
| M4 Đánh giá | Đầy đủ | F-M4-01, 02 | [DEC: D0.3 (sửa)] |
| M5 Quản trị POI | Đầy đủ | F-M5-01, 02 | [DEC: D0.3 (sửa)] [DEC: D4] |
| M7 Lịch đã lưu | Đầy đủ + bình luận | F-M7-01, 02, 03 | Bình luận: [DEC: D0.3 (sửa)]; quyền theo A-4 (G-6) |
| M6 Chi phí | Lát cắt F-M3-06 | Tổng + chi phí/người chia đều | [DEC: D-MVP-slice]; cách tính [DEC: Q1] |
| M10 Chia sẻ | Lát cắt F-M10-01 | Link chỉ xem + Web Share + OG | [DEC: D-MVP-slice]; cách chia sẻ [DEC: Q3] |

### Ngoài phạm vi (Won't lần này)
| Tính năng | Lý do |
|---|---|
| F-M6-01 chi phí theo hạng mục, sửa từng dòng | [DEC: D0.3 (sửa)] |
| F-M8-01 bản đồ tuyến, dẫn đường | [DEC: D0.3 (sửa)] |
| F-M9-01 gợi ý khách sạn, nhà hàng | [DEC: D0.3 (sửa)] |
| F-M10-02 ảnh thẻ Instagram/Facebook | [DEC: Q3] |
| F-M11-01 thông báo in-app + email | [DEC: D0.3 (sửa)]; cách làm khi đến lượt: [DEC: Q4] |
| Gói Premium, thanh toán | [DEC: D-BM] chưa thu tiền ở Now; ranh giới G-7 |
| Cộng tác sửa realtime, chia tiền kiểu Splitwise | `06-journey-features.md` §4 |
| App mobile riêng | [DEC: D7 (sửa lần 2)] |

## 3. Vai trò người dùng

| Vai trò | Là ai | Xác định bằng | Làm được gì |
|---|---|---|---|
| Khách | Chưa đăng nhập | Không có Firebase Auth | Xem trang chủ, khám phá POI, chi tiết POI, đánh giá, trang link chia sẻ và bình luận trên đó |
| Người dùng | Đã đăng nhập, `status = active` | Firebase Auth + `users/{uid}` | Mọi việc của Khách + tạo chuyến, đánh giá POI, bình luận |
| Chủ chuyến | Người tạo chuyến | `trip.ownerId == uid` | Xem, sửa, tạo lại, lưu, xoá, chia sẻ chuyến của mình; xoá bình luận trên chuyến mình |
| Admin | Quản trị nội dung | Custom claim `admin: true` | Quản lý điểm đến, POI, khoá/mở khoá người dùng |
| Tài khoản bị khoá | Người dùng có `status = locked` | Custom claim `locked: true` + `users/{uid}.status` | Không đăng nhập được; mọi ghi bị Rules từ chối (BR-10) |

Nền tảng: website responsive **mobile-first**, không app riêng [DEC: D7 (sửa lần 2)]. `prior-research` §2 ghi D7 là desktop-first; mục ghi sau trong `decision-log.md` thắng.

## 4. Yêu cầu chức năng (FR)

| ID | Yêu cầu ("Hệ thống phải…") | Tính năng | Vai trò | Ưu tiên | Phạm vi | Nguồn |
|---|---|---|---|---|---|---|
| FR-01 | Cho phép đăng ký bằng họ tên, email, mật khẩu; tạo hồ sơ `users/{uid}` vai trò `user` | F-M1-01 | Khách | Must | MVP | [DEC: Q2] |
| FR-02 | Cho phép đăng nhập bằng email/mật khẩu và bằng Google; sau đăng nhập quay về trang `next` | F-M1-02 | Khách | Must | MVP | [DEC: Q2] |
| FR-03 | Cho phép đăng xuất và đặt lại mật khẩu qua email | F-M1-02 | Người dùng | Must | MVP | [INF: from prior-screens S02] |
| FR-04 | Cho phép sửa họ tên, ảnh đại diện và sở thích mặc định dùng để điền sẵn form tạo chuyến | F-M1-03 | Người dùng | Could | MVP | [INF: from prior-screens S13] |
| FR-05 | Cho phép Admin khoá/mở khoá người dùng kèm lý do; người bị khoá bị đăng xuất và không đăng nhập lại được | F-M1-04 | Admin | Should | MVP | [INF: from prior-ux-flows F6] |
| FR-06 | Cho phép tìm và lọc POI đã xuất bản theo điểm đến, từ khoá, danh mục, mức ngân sách; sắp xếp Phổ biến, Đánh giá cao, Giá thấp; bộ lọc phản ánh lên URL | F-M2-01 | Khách | Should | MVP | [INF: from prior-screens S03] |
| FR-07 | Hiển thị chi tiết POI: ảnh, danh mục, nhãn đã xác minh, giờ mở cửa, giá tham khảo theo mức ngân sách, thời lượng gợi ý, mô tả, điểm đánh giá | F-M2-02 | Khách | Should | MVP | [INF: from prior-screens S04] |
| FR-08 | Cho phép nhập tiêu chí chuyến: điểm đến, ngày đi–về, số người, mức ngân sách, ngân sách tối đa/người (tuỳ chọn), sở thích, nhịp độ, phương tiện, ghi chú | F-M3-01 | Người dùng | Must | MVP | [INF: from prior-screens S05] |
| FR-09 | Sinh lịch theo ngày và khung giờ từ danh sách POI ứng viên; mỗi điểm có nhãn "Đã xác minh" hoặc "AI đề xuất – chưa xác minh" | F-M3-02 | Người dùng | Must | MVP | [DEC: D4] [DEC: D5] |
| FR-10 | Hiển thị lịch theo ngày: giờ bắt đầu–kết thúc, tên điểm, danh mục, nhãn xác minh, chi phí ước tính/người, ghi chú AI | F-M3-03 | Chủ chuyến | Must | MVP | [INF: from prior-screens S07] |
| FR-11 | Cho phép tạo lại riêng một ngày, giữ nguyên các ngày khác, sau khi người dùng xác nhận ghi đè | F-M3-04 | Chủ chuyến | Should | MVP | [DOC: 06-journey-features J1] |
| FR-12 | Cho phép tạo lại cả chuyến với cùng tiêu chí | F-M3-04 | Chủ chuyến | Should | MVP | [DOC: 06-journey-features] |
| FR-13 | Lưu kết quả AI ngay thành chuyến `draft`; người dùng bấm "Lưu chuyến đi" để chuyển `saved` | F-M3-05 | Chủ chuyến | Must | MVP | [INF: from prior-ux-flows F1] |
| FR-14 | Hiển thị tổng chi phí ước tính và chi phí/người chia đều, cập nhật mỗi khi lịch đổi | F-M3-06 | Chủ chuyến | Must | MVP | [DEC: Q1] [DEC: D-MVP-slice] |
| FR-15 | Hiển thị danh sách đánh giá và điểm trung bình của POI | F-M4-01 | Khách | Should | MVP | [DEC: D0.3 (sửa)] |
| FR-16 | Cho phép viết, sửa, xoá đánh giá của chính mình (1–5 sao + nhận xét), mỗi người một đánh giá cho một POI | F-M4-02 | Người dùng | Should | MVP | [DEC: D0.3 (sửa)] |
| FR-17 | Cho phép Admin tạo, sửa, xoá, ẩn/hiện POI với trạng thái Nháp / Xuất bản / Ẩn | F-M5-01 | Admin | Must | MVP | [DEC: D4] |
| FR-18 | Cho phép Admin tạo, sửa điểm đến và bật/tắt điểm đến cho người dùng | F-M5-01 | Admin | Must | MVP | [INF: from prior-screens A04 + Q5] |
| FR-19 | Cho phép Admin tìm trên Google Places và tự điền tên, địa chỉ, toạ độ, giờ mở cửa, ảnh; cảnh báo khi `googlePlaceId` đã tồn tại | F-M5-02 | Admin | Should | MVP | [DEC: D4] |
| FR-20 | Hiển thị danh sách chuyến của tôi theo nhóm Sắp tới, Đã qua, Bản nháp | F-M7-01 | Người dùng | Must | MVP | [INF: from prior-screens S09] |
| FR-21 | Cho phép sửa lịch: thêm/bớt điểm, đổi thứ tự, chuyển sang ngày khác, đổi giờ; lưu một lần cho cả chuyến | F-M7-02 | Chủ chuyến | Must | MVP | [INF: from prior-ux-flows F4] |
| FR-22 | Cho phép thêm một POI từ trang chi tiết vào cuối một ngày của chuyến cùng điểm đến | F-M7-02, F-M2-02 | Người dùng | Should | MVP | [INF: from prior-ux-flows F3] |
| FR-23 | Cho phép người dùng đã đăng nhập bình luận dưới chuyến mà họ xem được | F-M7-03 | Người dùng | Should | MVP | [DEC: D0.3 (sửa)]; quyền: A-4 (G-6) |
| FR-24 | Cho phép người viết và chủ chuyến xoá bình luận | F-M7-03 | Người dùng, Chủ chuyến | Should | MVP | [PROP] |
| FR-25 | Cho phép chủ chuyến bật/tắt link chỉ xem và chia sẻ bằng Web Share (điện thoại) hoặc sao chép link | F-M10-01 | Chủ chuyến | Must | MVP | [DEC: Q3] [DEC: D-MVP-slice] |
| FR-26 | Mở link chỉ xem không cần đăng nhập; khi dán vào Zalo/Messenger hiện thẻ xem trước (OG) có tên chuyến, điểm đến, số ngày, chi phí/người | F-M10-01 | Khách | Must | MVP | [DEC: Q3] [DEC: D-MVP-slice] |
| FR-27 | Cho phép chủ chuyến xoá chuyến (xoá kèm bình luận, tắt link) | F-M7-01 | Chủ chuyến | Must | MVP | [INF: from prior-screens S07 menu] |
| FR-28 | Hiển thị số lượt tạo lịch AI còn lại trong ngày trước khi gửi yêu cầu | F-M3-02 | Người dùng | Must | MVP | [INF: from prior-screens S05] + BR-04 |
| — | Chi phí theo hạng mục | F-M6-01 | — | Won't | Sau MVP | [DEC: D0.3 (sửa)] |
| — | Bản đồ tuyến, dẫn đường, chế độ Hôm nay | F-M8-01 | — | Won't | Sau MVP | [DEC: D0.3 (sửa)] |
| — | Gợi ý khách sạn, nhà hàng | F-M9-01 | — | Won't | Sau MVP | [DEC: D0.3 (sửa)] |
| — | Ảnh thẻ mạng xã hội | F-M10-02 | — | Won't | Sau MVP | [DEC: Q3] |
| — | Thông báo thời tiết, giờ mở cửa | F-M11-01 | — | Won't | Sau MVP | [DEC: Q4] |

## 5. Quy tắc nghiệp vụ (BR)

| ID | Quy tắc | Áp dụng cho | Nguồn |
|---|---|---|---|
| BR-01 | Chuyến dài 1–7 ngày; ngày đi ≥ hôm nay (giờ Việt Nam); số người 1–20, mặc định 2 | FR-08 | [INF: from prior-screens S05] |
| BR-02 | Chi phí/người của một điểm lấy từ giá tham khảo của POI theo mức ngân sách: Tiết kiệm = `priceMin`, Trung bình = trung bình cộng, Cao cấp = `priceMax`. Tổng chuyến = Σ chi phí/người của các điểm × số người. Chi phí/người của chuyến = tổng ÷ số người, làm tròn **lên** bội số 1.000 ₫ | FR-14 | [DEC: Q1] chia đều; cách lấy giá và làm tròn `[PROP]` |
| BR-03 | Điểm "AI đề xuất – chưa xác minh" không có giá; tính 0 ₫ và hiện "Chưa có giá" | FR-09, FR-14 | `[PROP]`, theo [DEC: D5] |
| BR-04 | Người dùng gói miễn phí có **10 lượt AI/ngày**, đặt lại lúc 00:00 giờ Việt Nam. Mỗi lần tạo chuyến, tạo lại chuyến hoặc tạo lại một ngày tính 1 lượt. Lỗi do hệ thống (AI lỗi, quá thời gian) không trừ lượt | FR-09, FR-11, FR-12, FR-28 | [DEC: D-AI-quota]; ranh giới Premium: G-7 |
| BR-05 | AI chỉ được chọn POI trong danh sách ứng viên; được đề xuất **tối đa 2 điểm ngoài danh sách mỗi ngày**, các điểm này mang nhãn chưa xác minh | FR-09 | [DEC: D5]; số 2 là `[PROP]` |
| BR-06 | Nhịp độ: Thư thả 2–3 điểm/ngày, Vừa phải 4–5, Dày đặc 6–8 | FR-08, FR-09 | [INF: from prior-screens S05]; trần 8 là `[PROP]` |
| BR-07 | Chuyến `draft` không được mở trong 7 ngày thì bị xoá tự động | FR-13 | [INF: from prior-ux-flows F1] |
| BR-08 | Bình luận: phải đăng nhập; 1–500 ký tự; ai xem được chuyến (chủ chuyến, hoặc người có link khi link bật) thì đọc được bình luận | FR-23, FR-24 | A-4 (G-6); độ dài `[PROP]` |
| BR-09 | Đánh giá: mỗi người một đánh giá/POI; 1–5 sao; nhận xét 10–1.000 ký tự | FR-16 | [INF: from prior-screens S04] |
| BR-10 | Tài khoản bị khoá không đăng nhập được và không ghi được dữ liệu; nội dung cũ vẫn hiển thị | FR-05 | [INF: from prior-ux-flows F6] |
| BR-11 | POI chỉ là ứng viên cho AI và chỉ hiện ở Khám phá khi `status = published` và điểm đến `isOpen = true` | FR-06, FR-09 | [DEC: D4] + [INF: from prior-screens A04] |
| BR-12 | Link chỉ xem luôn hiển thị **bản mới nhất** của chuyến; chủ chuyến tắt link thì link trả "không còn khả dụng" ngay | FR-25, FR-26 | `[PROP]`; PG-5 |
| BR-13 | Mật khẩu ≥ 8 ký tự, có cả chữ và số | FR-01 | [INF: from prior-screens S02] |

## 6. Yêu cầu phi chức năng (NFR)

| ID | Nhóm | Yêu cầu đo được | Cách đo | Nguồn |
|---|---|---|---|---|
| NFR-01 | Hiệu năng | p95 thời gian `generateItinerary` cho chuyến 3 ngày ≤ 15 giây; hết 30 giây thì dừng và báo lỗi | Log thời gian trong `aiLogs` | KPI-4, A-1; 30 giây: [INF: from prior-screens S06] |
| NFR-02 | Độ tin cậy AI | ≥ 90% điểm trong lịch sinh ra là POI đã xác minh | `aiLogs.verifiedRatio` trên 20 lịch test | KPI-3 |
| NFR-03 | Độ tin cậy AI | ≤ 5% lần gọi Gemini vẫn sai schema sau 1 lần thử lại | `aiLogs.outcome` | KPI-5 |
| NFR-04 | Chi phí | Trung bình ≤ 3 lần gọi Gemini cho mỗi chuyến được lưu | `aiLogs` ÷ số chuyến `saved` | KPI-6 |
| NFR-05 | Hiệu năng | LCP trang chủ ≤ 2,5 giây trên 4G; JS ban đầu ≤ 200 KB gzip; Maps JS chỉ tải khi cần | Lighthouse mobile | KPI-7, [INF: from prior-DESIGN §11] |
| NFR-06 | Bảo mật | Security Rules từ chối mặc định; mỗi dòng ma trận quyền trong `04-data-model.md` có test emulator chạy trong CI | CI | R7 |
| NFR-07 | Bảo mật | Khoá Gemini và khoá Places chỉ nằm trong Secret Manager, dùng trong Cloud Functions; client không gọi Gemini/Places trực tiếp | Review + quét bundle | [DOC: prior-research §8] |
| NFR-08 | Chi phí | Có budget alert trên Google Cloud; rate limit AI theo BR-04; cache kết quả AI và Places | Cấu hình dự án | R2, R6 |
| NFR-09 | Khả năng truy cập | Đạt WCAG 2.2 AA: axe-core 0 lỗi serious/critical; vùng chạm ≥ 44×44 px; kéo thả có nút Lên/Xuống thay thế | axe trong e2e | [INF: from prior-DESIGN §10] |
| NFR-10 | Tương thích | Dùng tốt từ 360 px; Chrome và Safari (iOS) bản hiện hành và bản trước đó | e2e trên 2 viewport | [DEC: D7 (sửa lần 2)]; trình duyệt `[PROP]` |
| NFR-11 | Quan sát | Mỗi lần gọi AI ghi `aiLogs` (uid, tác vụ, thời gian, kết quả, tỷ lệ verified); không ghi ghi chú tự do của người dùng | Kiểm tra log | R1, R2 |
| NFR-12 | Ngôn ngữ | Toàn bộ chuỗi giao diện tiếng Việt nằm trong `vi.json`; tiền VNĐ số nguyên, định dạng `1.250.000 ₫` | Review | [DEC: D2] [DEC: D3] |
| NFR-13 | Đo lường | Ghi sự kiện `trip_generated`, `trip_saved`, `share_enabled`, `share_opened` để tính KPI-1, KPI-2, KPI-Rf1 | Analytics | `07-roadmap.md` |

## 7. Phụ thuộc bên ngoài & rủi ro

| Phụ thuộc / rủi ro | FR bị ảnh hưởng | Cách giảm | Nguồn |
|---|---|---|---|
| Gemini API (structured output) | FR-09, FR-11, FR-12 | JSON Schema + Zod, thử lại 1 lần, kiểm tra `poiId` phía server | R1, `05-ai-contract.md` |
| Hết quota Gemini | FR-09, FR-11, FR-12 | BR-04, cache theo hash, tạo lại theo ngày | R2 |
| POI seed ít | FR-09 | Seed 8 điểm × 20–40 POI trước khi demo AI; FR-19 | R9, [DEC: Q5] |
| Google Places (Admin) | FR-19 | Chỉ Admin gọi, qua function; lưu kết quả vào Firestore | R6, [DEC: D4] |
| Firebase Auth, Firestore, Functions (gói Blaze) | Tất cả | Emulator cho dev và CI; budget alert | R7, `05-blueprint.md` |
| Quyền bình luận chưa chốt | FR-23, FR-24 | Dùng A-4 (phải đăng nhập) | G-6, DG-1 |
| Màn hình GĐ2 chưa có | Mọi FR có giao diện | Dùng `prior-screens.md` như màn hình tạm | PG-2 |

## 8. Ghi chú mâu thuẫn đầu vào

| Mâu thuẫn | Xử lý |
|---|---|
| D7 trong `prior-research` (desktop-first) và `D7 (sửa lần 2)` (mobile-first) | Mục ghi sau thắng: mobile-first |
| `D0.3 (sửa)` xếp M6, M10 sau MVP; `06-journey-features.md` (draft) đưa lát cắt F-M3-06 và F-M10-01 vào MVP | PO chọn giữ trong MVP: [DEC: D-MVP-slice] |
| `prior-screens.md` (theo D0.3 cũ) ghi đánh giá trên S04 và trang chia sẻ S10 là "Sau MVP", chưa có chỗ bình luận | Theo `D0.3 (sửa)`: M4 và bình luận thuộc MVP; S10 theo PG-1. Ghi PG-2 |
| Discovery trích `prior-research` bằng thẻ `[DOC]` trong khi README GĐ1 phân loại file đó là INF/PROP | Trong GĐ3 dùng `[INF: from prior-*]`; ghi vào "Báo lại cho giai đoạn trước" |

## Giả định

| ID | Giả định | Nếu sai thì | Cách kiểm chứng |
|---|---|---|---|
| A-P1 | Màn hình trong `prior-screens.md` gần đúng với đầu ra GĐ2 sau này | Sửa US và AC theo màn mới | Chạy `trekmate-design`, đối chiếu |
| A-P2 | 10 lượt AI/ngày [DEC: D-AI-quota] đủ cho một người lên một chuyến | Đề xuất PO nới hạn | Đếm `aiUsage` khi thử với nhóm |
| A-4 | (kế thừa GĐ1) Bình luận phải đăng nhập | Đổi Rules và FR-23 | Trả lời G-6 |

## Bàn giao
- Use Cases, User Stories: FR-01…FR-28.
- Data Model: vai trò §3 và BR quyết định ma trận quyền.
- AI Contract: FR-09, FR-11, FR-12, BR-02…BR-06, NFR-01…NFR-04.
- Backlog: MoSCoW giữ nguyên từ GĐ1.
- Giai đoạn 4: NFR thành test hiệu năng, axe, test Rules, cấu hình budget alert.
- Giai đoạn 5: §1 và NFR-13 là căn cứ số liệu demo.
