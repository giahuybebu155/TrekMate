---
topic: Flows
status: draft
sources: [prior-ux-flows, 04-screens, 06-journey-features, decision-log, 01-prd]
updated: 2026-12-04
---

# UX Flows

> **Từ viết tắt trong file:** **FLn** = luồng màn hình (bản nháp cũ gọi `Fn`) · **Jn** = hành trình người dùng GĐ1 · **Snn / Ann / X01** = màn hình · **P1/P2/P3** = persona · **BR-nn** = quy tắc nghiệp vụ · **AI** = Gemini · **POI** = địa điểm · **DG-n** = câu hỏi chờ PO của GĐ2. Đầy đủ: [bảng thuật ngữ](../00-process/glossary.md).

## TL;DR
- 10 luồng: 9 MVP, 1 Sau MVP. Đổi tên `F1–F7` của bản nháp thành `FL1–FL7` và giữ nguyên thứ tự.
- **Mới:** FL8 bình luận dưới chuyến, FL9 viết đánh giá. **FL7 chia sẻ** chuyển vào MVP [DEC: D-MVP-slice].
- Mọi luồng có nhánh chưa đăng nhập hoặc không có quyền và ít nhất một đường lỗi.
- Hành trình J1 đi qua FL1 → FL7 → FL8; J2 qua FL3 → FL9; J3 qua FL1 → FL4.

## Tổng quan

| ID | Luồng | Persona | Hành trình / tính năng | Màn hình | Phạm vi |
|---|---|---|---|---|---|
| FL1 | Tạo chuyến đi bằng AI, lưu | P1, P3 | J1, J3 · F-M3-01…06 | S01 → S05 → S06 → S07 | MVP |
| FL2 | Đăng ký / đăng nhập | Mọi người | F-M1-01, F-M1-02 | S02 | MVP |
| FL3 | Khám phá → thêm vào chuyến | P2 | J2 · F-M2-01, F-M2-02, F-M7-02 | S03 → S04 → S07 | MVP |
| FL4 | Chỉnh sửa lịch trình | P3, P1 | J3 · F-M7-02 | S07 → S08 → S07 | MVP |
| FL5 | Admin thêm POI | Admin | F-M5-01, F-M5-02 | A02 → A03 → A02 | MVP |
| FL6 | Admin khoá / mở khoá người dùng | Admin | F-M1-04 | A05 | MVP |
| FL7 | Chia sẻ link chỉ xem | P1 | J1 · F-M10-01 | S07 → C-ShareSheet → S10 | MVP |
| FL8 | Bình luận dưới chuyến | P1 và bạn đi cùng | J1 · F-M7-03 | S10 / S07 | MVP |
| FL9 | Viết / sửa đánh giá địa điểm | P2 | J2 · F-M4-02 | S04 | MVP |
| FL10 | Chế độ "Hôm nay" trong chuyến | P1, P3 | F-M8-01 | S11 | Sau MVP |

## FL1: Tạo chuyến đi bằng AI
**Bắt đầu khi:** người dùng bấm "Tạo lịch trình" ở S01 hoặc "Tạo" ở thanh điều hướng. **Kết thúc khi:** chuyến ở trạng thái Đã lưu.

```mermaid
flowchart TD
  A[S01 Trang chủ / S09] -->|Tạo lịch trình| B{Đã đăng nhập?}
  B -- Chưa --> L[S02 Đăng nhập] -->|next=/trips/new| C
  B -- Rồi --> C[S05 Bước 1: điểm đến, ngày, số người]
  C --> D[Bước 2: ngân sách] --> E[Bước 3: sở thích, nhịp độ, phương tiện] --> F[Bước 4: xác nhận + lượt còn lại]
  F --> Q{Còn lượt AI?}
  Q -- Hết --> QX[S05: thông báo hết lượt, nút tắt]
  Q -- Còn --> G[S06 Đang tạo]
  G --> H{Kết quả}
  H -- Lỗi hoặc quá 30s --> GX[S06 lỗi: Thử lại / Sửa tiêu chí, không trừ lượt]
  GX -->|Thử lại| G
  GX -->|Sửa tiêu chí| F
  H -- Không đủ POI --> PX[S05: gợi ý ít ngày hơn hoặc điểm đến khác]
  H -- Thành công --> I[S07 Bản nháp]
  I -->|Tạo lại ngày này| R[Xác nhận → chỉ ngày đó thành skeleton] --> I
  I -->|Chỉnh sửa| FL4[FL4]
  I -->|Lưu chuyến đi| K[S07 Đã lưu + toast]
  K -->|Chia sẻ| FL7[FL7]
```

**Quy tắc:** kết quả AI lưu ngay thành chuyến Bản nháp để không mất khi tải lại; chỉ thành Đã lưu khi người dùng bấm (T-4). Bản nháp không mở 7 ngày tự xoá (BR-07). Mỗi lần tạo, tạo lại một ngày, tạo lại cả chuyến tính 1 lượt; lỗi hệ thống không tính (BR-04). Dữ liệu wizard nằm trong query string.
**Đường lỗi:** hết lượt ở bước 4 · AI lỗi hoặc quá 30 giây ở S06 · không đủ POI · tạo lại một ngày lỗi → giữ ngày cũ + toast · mất mạng → thanh offline, nút tạo tắt.

## FL2: Đăng ký / đăng nhập
**Bắt đầu khi:** người dùng mở S02 trực tiếp hoặc bị chuyển tới vì cần đăng nhập. **Kết thúc khi:** quay về `next`.

```mermaid
flowchart LR
  A[S02] --> B{Phương thức}
  B -- Google --> G[Cửa sổ Google] --> P
  G -- Đóng giữa chừng --> A
  B -- Email --> V{Hợp lệ?}
  V -- Không --> VE[Lỗi dưới ô, giữ dữ liệu] --> A
  V -- Có --> R{Kết quả}
  R -- Email đã có / sai mật khẩu / mất mạng --> RX[Thông báo lỗi] --> A
  R -- OK --> P{Tài khoản bị khoá?}
  P -- Có --> SX[Đăng xuất + 'Tài khoản của bạn đã bị tạm khoá']
  P -- Không --> N[Về next hoặc /]
```

**Quy tắc:** lần đầu đăng nhập tạo hồ sơ người dùng; quên mật khẩu luôn trả cùng một câu (không lộ email có tồn tại).

## FL3: Khám phá → thêm vào chuyến
**Bắt đầu khi:** người dùng mở Khám phá. **Kết thúc khi:** địa điểm nằm trong một ngày của chuyến.

```mermaid
flowchart LR
  A[S03 Khám phá] -->|Lọc, tìm| A
  A --> B[S04 Chi tiết]
  B -->|Thêm vào chuyến đi| C{Đã đăng nhập?}
  C -- Chưa --> L[S02] --> B
  C -- Rồi --> D[Sheet: chuyến cùng điểm đến + ngày]
  D -->|Chưa có chuyến| E[Tạo chuyến mới 1 ngày chứa địa điểm] --> S7[S07]
  D -->|Ngày đã 8 điểm| DX[Chọn ngày khác] --> D
  D -->|Chọn ngày| F[Toast 'Đã thêm vào Ngày n' + Mở chuyến đi] --> S7
```

**Đường lỗi:** POI bị ẩn trong lúc xem → "Địa điểm không còn khả dụng." · lưu lỗi → toast lỗi, sheet giữ lựa chọn.

## FL4: Chỉnh sửa lịch trình
**Bắt đầu khi:** bấm "Chỉnh sửa" ở S07. **Kết thúc khi:** lưu hoặc bỏ thay đổi.

```mermaid
flowchart TD
  A[S07] -->|Chỉnh sửa| B[S08]
  B -->|Kéo thả / Lên-Xuống / Chuyển ngày / Đổi giờ / Xoá / Thêm địa điểm| B
  B --> V{Giờ hợp lệ?}
  V -- Không --> VE[Lỗi tại mục, nút lưu chặn] --> B
  V -- Có, có cảnh báo trùng giờ --> W[Cảnh báo, vẫn cho lưu] --> S
  V -- Có --> S[Lưu thay đổi]
  S -- Lỗi --> SX[Toast lỗi, giữ bản đang sửa] --> B
  S -- OK --> A2[S07 + toast 'Đã lưu thay đổi']
  B -->|Huỷ hoặc rời trang khi có thay đổi| C{Bỏ thay đổi?}
  C -- Bỏ --> A
  C -- Tiếp tục sửa --> B
```

**Quy tắc:** chi phí và cảnh báo tính lại tạm thời trên trình duyệt; lưu một lần cho cả chuyến.

## FL5: Admin thêm POI
```mermaid
flowchart LR
  A[A02] -->|Thêm địa điểm| B[A03]
  B -->|Tìm trên Google Places| C{Kết quả}
  C -- Lỗi --> CX['Bạn có thể nhập tay'] --> E
  C -- Trùng POI cũ --> CD['Địa điểm này đã có' + Mở địa điểm cũ]
  C -- OK --> D[Tự điền tên, địa chỉ, toạ độ, giờ, ảnh] --> E[Admin bổ sung danh mục, giá, thời lượng]
  E --> F{Hợp lệ?}
  F -- Không --> B
  F -- Có --> G{Lưu nháp / Xuất bản} --> H[A02 + toast]
```
**Bắt đầu khi:** Admin ở A02. **Kết thúc khi:** POI được lưu. Người không phải Admin mở `/admin/*` → X01 403.

## FL6: Admin khoá / mở khoá người dùng
A05 → chọn người dùng → "Khoá" / "Mở khoá" → hộp xác nhận (lý do bắt buộc khi khoá) → toast "Đã khoá tài khoản" · Lỗi: người dùng không còn tồn tại → tải lại danh sách; lỗi lưu → "Thử lại" · Admin không thể khoá chính mình (nút tắt).

## FL7: Chia sẻ link chỉ xem
**Bắt đầu khi:** chủ chuyến bấm "Chia sẻ" ở S07. **Kết thúc khi:** người nhận mở được S10.

```mermaid
flowchart TD
  A[S07] -->|Chia sẻ| B{Chuyến đã lưu?}
  B -- Chưa --> BX[Sheet: 'Lưu chuyến đi trước khi chia sẻ.']
  B -- Rồi --> C[C-ShareSheet: bật 'Cho phép xem bằng link']
  C --> D{Thiết bị có Web Share?}
  D -- Có --> E[Bảng chia sẻ của điện thoại → Zalo / Messenger]
  D -- Không --> F[Sao chép link + toast 'Đã sao chép link']
  E --> G[Người nhận mở /s/:shareId]
  F --> G
  G --> H{Link còn bật?}
  H -- Có --> S10[S10 xem lịch, không cần đăng nhập]
  H -- Không --> X['Liên kết này không còn khả dụng.']
  C -->|Tắt link| T[Link cũ hết hiệu lực ngay]
```

**Quy tắc:** link luôn hiện bản mới nhất (BR-12, còn chờ PG-5 ở GĐ3); bật lại dùng lại link cũ.

## FL8: Bình luận dưới chuyến
**Bắt đầu khi:** người xem mở tab Bình luận ở S10 hoặc S07. **Kết thúc khi:** bình luận hiện trong danh sách.

```mermaid
flowchart TD
  A[S10 / S07 tab Bình luận] --> B{Đã đăng nhập?}
  B -- Chưa --> L['Đăng nhập để bình luận' → S02] --> A
  B -- Rồi --> C[Nhập 1–500 ký tự]
  C --> V{Hợp lệ?}
  V -- Không --> VE[Lỗi dưới ô] --> C
  V -- Có --> D{Link còn bật hoặc là chủ chuyến?}
  D -- Không --> DX['Chuyến đi này không còn được chia sẻ.']
  D -- Có --> E[Bình luận hiện cuối danh sách]
  E -->|Xoá: người viết hoặc chủ chuyến| F[Xác nhận → biến mất]
```

**Quy tắc:** phải đăng nhập mới viết (giả định A-4, DG-1); ai xem được chuyến thì đọc được bình luận (BR-08). Gửi lỗi giữ nội dung trong ô.

## FL9: Viết / sửa đánh giá
S04 → "Viết đánh giá" → chưa đăng nhập: S02 rồi quay lại → C-ReviewSheet chọn sao + nhận xét 10–1.000 ký tự → "Gửi đánh giá" → toast "Đã gửi đánh giá", điểm trung bình cập nhật · Đã có đánh giá: nút thành "Sửa đánh giá", menu ⋯ có "Xoá" (xác nhận) · Lỗi gửi: giữ nội dung + "Thử lại".

## Điều hướng tổng thể
- **Điện thoại (< 1024 px):** C-BottomNav Khám phá (S03) · Chuyến đi (S09) · **Tạo** (S05) · Tài khoản (S13, hoặc S02 nếu chưa đăng nhập). Ẩn ở S05, S06, S08 để nhường thanh hành động.
- **Máy tính (≥ 1024 px):** C-TopBar logo → S01 · Khám phá · Chuyến đi của tôi · nút "Tạo chuyến đi" · avatar (Tài khoản, Quản trị nếu là Admin, Đăng xuất).
- **Quản trị:** sidebar riêng, `/admin/*` có chặn theo vai trò.
- **Trang chia sẻ S10:** không có thanh điều hướng đầy đủ, chỉ logo + banner về S01, để người nhận tập trung vào lịch.

## Bàn giao
- **Prototype:** FL1, FL4, FL7, FL8 liên kết được giữa các file màn hình.
- **GĐ3:** FL1 ↔ UC-02, UC-03 · FL2 ↔ UC-01 · FL3 ↔ UC-06 · FL4 ↔ UC-04 · FL7 ↔ UC-09 · FL8 ↔ UC-08 · FL9 ↔ UC-07 · FL5 ↔ UC-10 · FL6 ↔ UC-11. Use case đang trích `F1–F7` của bản nháp; đổi sang `FLn` khi cập nhật GĐ3.
