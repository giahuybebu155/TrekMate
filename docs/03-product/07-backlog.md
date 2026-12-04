---
topic: Backlog
status: draft
sources: [03-user-stories, 01-prd, 06-journey-features, 07-roadmap, 05-blueprint, decision-log, prior-research]
updated: 2026-12-04
---

# Backlog

> **Từ viết tắt trong file:** **Backlog** = danh sách việc cần làm · **SP** = Sprint 1 tuần · **US** = User Story · **Điểm** = ước lượng công sức · **DoD** (Definition of Done) = điều kiện để story được coi là xong · **MoSCoW** = Must/Should/Could/Won't · **RICE** = công thức chấm ưu tiên · **CI** = kiểm tra tự động khi mở PR (Pull Request). Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 6 sprint 1 tuần (SP-0…SP-5) cho 27 story, 112 điểm, năng lực giả định 20 điểm/sprint `[PROP]`.
- Thứ tự theo phụ thuộc trong Roadmap: nền tảng + đăng nhập → Admin seed POI → sinh lịch AI → sửa, tạo lại → chia sẻ, khám phá → đánh giá, bình luận, đo NFR.
- Mọi sprint ở trạng thái **dự kiến**: Discovery còn draft và PG-2 (màn hình tạm) còn mở. PG-1, PG-3 đã chốt ngày 04/12/2026.
- Rủi ro tiến độ lớn nhất: dữ liệu POI thật cho 8 điểm đến (R9) là việc nhập liệu của đội, chạy song song từ SP-1.

## 1. Giả định năng lực

| Mục | Giá trị | Nguồn |
|---|---|---|
| Độ dài sprint | 1 tuần | [DEC: D8] |
| Đội | 5 sinh viên + Claude Code | [DOC: prior-research §8] (PM, Frontend, Backend, AI/Tích hợp, Kiểm thử) |
| Năng lực/sprint | 20 điểm | `[PROP]`; sửa theo velocity thật sau SP-0 |
| Ngày bắt đầu SP-0 | `[TBD]` | Chưa có lịch đồ án mới (`07-roadmap.md`) |
| Hạn MVP | `[TBD]` | G-1, hạn bảo vệ đồ án chưa có |

## 2. Thứ tự và phụ thuộc

```mermaid
flowchart LR
  US01[US-01 Khung] --> US02[US-02 Firebase/CI]
  US02 --> US03[US-03 Seed]
  US02 --> US04[US-04 Đăng ký] --> US05[US-05 Đăng nhập]
  US03 --> US08[US-08 Admin/điểm đến]
  US05 --> US08 --> US09[US-09 POI] --> US10[US-10 Places]
  US08 --> US06[US-06 Khoá user]
  US05 --> US13[US-13 Form]
  US08 --> US13
  US13 --> US14[US-14 Sinh lịch AI]
  US03 --> US14
  US14 --> US15[US-15 Xem lịch + chi phí] --> US18[US-18 Lưu]
  US15 --> US16[US-16 Tạo lại ngày] --> US17[US-17 Tạo lại chuyến]
  US18 --> US19[US-19 Chuyến của tôi]
  US15 --> US20[US-20 Sửa lịch]
  US18 --> US23[US-23 Bật link] --> US24[US-24 Trang link + OG]
  US09 --> US11[US-11 Khám phá] --> US12[US-12 Chi tiết POI]
  US12 --> US21[US-21 Thêm vào chuyến]
  US20 --> US21
  US12 --> US25[US-25 Xem đánh giá] --> US26[US-26 Viết đánh giá]
  US24 --> US22[US-22 Bình luận]
  US14 --> US27[US-27 Đo NFR]
  US24 --> US27
  US05 --> US07[US-07 Hồ sơ]
  US13 --> US07
```

## 3. Sprint

### SP-0: Nền tảng và đăng nhập
- **Mục tiêu sprint:** người dùng đăng ký, đăng nhập email hoặc Google trên bản chạy local; CI chạy test Rules.
- **Trạng thái:** dự kiến

| US | Tên | Điểm | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| US-01 | Khởi tạo dự án web | 3 | — | Must |
| US-02 | Firebase, emulator, Rules nền, CI | 5 | US-01 | Must |
| US-03 | Script seed và bộ dữ liệu test | 3 | US-02 | Must |
| US-04 | Đăng ký bằng email | 3 | US-02 | Must |
| US-05 | Đăng nhập email/Google, đăng xuất, quên mật khẩu | 5 | US-04 | Must |
| | **Tổng** | **19** | | |

- **Demo:** đăng ký, đăng nhập Google, đăng xuất; CI đỏ khi một test Rules hỏng.
- **Rủi ro:** cấu hình Firebase lần đầu (gói Blaze, secret) tốn thời gian hơn dự kiến.

### SP-1: Admin nạp dữ liệu POI
- **Mục tiêu sprint:** Admin nạp và xuất bản POI cho ít nhất 2 điểm đến bằng Google Places.
- **Trạng thái:** dự kiến

| US | Tên | Điểm | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| US-08 | Admin vào khu quản trị và quản lý điểm đến | 5 | US-03, US-05 | Must |
| US-09 | Admin thêm, sửa, ẩn, xoá POI | 5 | US-08 | Must |
| US-10 | Admin tự điền POI từ Google Places | 5 | US-09 | Should |
| US-06 | Admin khoá/mở khoá người dùng | 3 | US-08 | Should |
| | **Tổng** | **18** | | |

- **Demo:** thêm "Chùa Cầu" từ Places, xuất bản, thấy số POI Hội An tăng.
- **Việc song song (ngoài điểm):** đội nhập POI thật, mục tiêu 20–40/điểm cho 8 điểm trước cuối SP-2 [DEC: Q5] (R9).
- **Rủi ro:** Places API cần bật billing; chi phí theo trường dữ liệu yêu cầu.

### SP-2: Lịch AI đầu tiên
- **Mục tiêu sprint:** P1 nhập tiêu chí, nhận lịch 3 ngày từ POI đã kiểm duyệt, thấy chi phí/người và lưu.
- **Trạng thái:** dự kiến

| US | Tên | Điểm | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| US-13 | Nhập tiêu chí chuyến và xem lượt còn lại | 3 | US-05, US-08 | Must |
| US-14 | Sinh lịch AI từ POI đã kiểm duyệt | 8 | US-13, US-03 | Must |
| US-15 | Xem lịch theo ngày với chi phí/người | 5 | US-14 | Must |
| US-18 | Lưu chuyến | 3 | US-15 | Must |
| | **Tổng** | **19** | | |

- **Demo:** luồng J1 bước 1–4 trên Hội An; nhãn "AI đề xuất – chưa xác minh" khi có.
- **Rủi ro:** p95 vượt 15 giây (A-AI1); chọn sai API Gemini (generateContent hay Interactions) phải làm lại.

### SP-3: Chỉnh lịch cho vừa nhóm
- **Mục tiêu sprint:** chủ chuyến tạo lại một ngày, sửa tay, lưu và quản lý danh sách chuyến.
- **Trạng thái:** dự kiến

| US | Tên | Điểm | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| US-16 | Tạo lại riêng một ngày | 5 | US-15 | Should |
| US-17 | Tạo lại cả chuyến | 2 | US-14, US-16 | Should |
| US-19 | Danh sách chuyến của tôi và xoá chuyến | 3 | US-18 | Must |
| US-20 | Sửa lịch | 8 | US-15 | Must |
| | **Tổng** | **18** | | |

- **Demo:** J3 của P3: tạo lại ngày 2, bớt điểm, đổi thứ tự bằng bàn phím, lưu.
- **Rủi ro:** kéo thả trên điện thoại và phương án bàn phím (NFR-09) tốn công.

### SP-4: Chia sẻ và khám phá
- **Mục tiêu sprint:** P1 gửi link vào Zalo, bạn mở không cần đăng nhập; P2 lọc điểm rẻ và thêm vào chuyến.
- **Trạng thái:** dự kiến · [DEC: D-MVP-slice]

| US | Tên | Điểm | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| US-23 | Bật link chỉ xem và chia sẻ | 3 | US-18 | Must |
| US-24 | Xem chuyến qua link, có thẻ xem trước | 5 | US-23 | Must |
| US-11 | Khám phá và lọc địa điểm | 5 | US-09 | Should |
| US-12 | Xem chi tiết địa điểm | 3 | US-11 | Should |
| US-21 | Thêm địa điểm từ trang chi tiết vào chuyến | 3 | US-12, US-20 | Should |
| | **Tổng** | **19** | | |

- **Demo:** J1 trọn vẹn (KPI-1 đếm được lượt mở link) và J2 bước 1–2.
- **Rủi ro:** thẻ xem trước trên Zalo (A-F2).

### SP-5: Đánh giá, bình luận, kiểm tra trước demo
- **Mục tiêu sprint:** P2 đánh giá địa điểm, nhóm bình luận dưới chuyến; có số liệu NFR cho buổi trình bày.
- **Trạng thái:** dự kiến · chờ G-6 (US-22)

| US | Tên | Điểm | Phụ thuộc | Ưu tiên |
|---|---|---|---|---|
| US-25 | Xem đánh giá địa điểm | 2 | US-12 | Should |
| US-26 | Viết, sửa, xoá đánh giá | 5 | US-25 | Should |
| US-22 | Bình luận dưới chuyến | 5 | US-24 | Should |
| US-07 | Sửa hồ sơ và sở thích mặc định | 2 | US-05, US-13 | Could |
| US-27 | Kiểm tra NFR và chuẩn bị demo | 5 | US-14, US-24 | Must |
| | **Tổng** | **19** | | |

- **Demo:** toàn bộ MVP theo J1, J2, J3; bảng số liệu KPI-3…KPI-7.
- **Rủi ro:** G-6 đổi quyền bình luận → US-22 đổi Rules.

## 4. Product backlog còn lại

| Mục | Lý do chưa xếp |
|---|---|
| Kiểm duyệt đánh giá, báo cáo bình luận (A06) | Sau MVP theo `prior-screens.md` |
| "Sao chép chuyến vào tài khoản của tôi" từ link | Sau MVP (`prior-screens.md` S10) |
| Xoá tài khoản | Chưa có FR (`04-data-model.md` §5) |
| App Check cho callable | `06-functions.md` §2 |
| F-M6-01, F-M8-01, F-M9-01, F-M10-02, F-M11-01 | Won't lần này [DEC: D0.3 (sửa)] |
| Gói Premium | G-7, [DEC: D-BM] |

## 5. Definition of Done

- Code merge vào `main` qua PR; CI xanh (lint, typecheck, unit, test Rules trên emulator).
- Mỗi AC của story có ít nhất một test tự động; AC chỉ kiểm được bằng tay (ví dụ Web Share trên điện thoại) ghi bước kiểm trong PR.
- Mọi dòng ma trận quyền mà story đụng tới có test emulator (NFR-06).
- Giao diện khớp màn hình của GĐ2 (tạm: `prior-screens.md`); chuỗi nằm trong `vi.json`; axe-core không có lỗi serious/critical trên trang mới (NFR-09).
- Không secret trong client (NFR-07).
- NFR liên quan đã đo nếu story có NFR (US-14, US-27).
- Cập nhật cột Trạng thái trong `03-user-stories.md` và ma trận truy vết trong `README.md`.

## 6. Nghi lễ Scrum (tối giản)

| Việc | Khi nào | Ai |
|---|---|---|
| Sprint planning | Đầu tuần, 30 phút | Cả đội; PO chốt mục tiêu sprint |
| Daily | Mỗi ngày, 10 phút trên nhóm chat | Cả đội |
| Review / demo | Cuối tuần | PO duyệt theo mục Demo của sprint |
| Retro | Sau review, 15 phút | Cả đội; sửa năng lực sprint sau theo velocity |
| Duyệt PR | Trước merge | Ít nhất 1 thành viên khác người viết; QA kiểm AC |

## Bàn giao
- Giai đoạn 4: làm từng sprint theo thứ tự; mỗi story một nhánh và một PR; DoD là điều kiện merge.
- Giai đoạn 5: mục tiêu và demo từng sprint là khung trình bày tiến độ; US-27 cho số liệu.
