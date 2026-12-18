# Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)

> **Nhóm chuyên môn:** Nông nghiệp, OCOP, HTX & ESG Xanh | **Kho độc lập:** `vbc-official/agr-direct-farmer-purchase-01tndn` | **Giấy phép:** MIT

Hướng dẫn lập đúng, đủ và hợp pháp Bảng kê thu mua hàng hóa, dịch vụ mua vào không có hóa đơn (Mẫu 01/TNDN) khi doanh nghiệp hoặc Hợp tác xã mua nông, lâm, thủy sản trực tiếp từ người nông dân tự sản xuất bán ra.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp chế biến, thương mại nông sản hoặc HTX thu mua lúa, cà phê, tiêu, điều, rau củ, thủy sản trực tiếp từ hộ nông dân không có hóa đơn GTGT.
- Kế toán cần rà soát bộ chứng từ giá vốn đầu vào để đảm bảo chi phí thu mua nông sản không bị cơ quan thuế xuất toán khi quyết toán thuế TNDN.
- Cần phân biệt rõ trường hợp nào được phép dùng Mẫu 01/TNDN và trường hợp nào bắt buộc phải có hóa đơn từ thương lái/hộ kinh doanh.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `agr-direct-farmer-purchase-01tndn` để thực hiện: Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Thông tư 78/2014/TT-BTC và Thông tư 96/2015/TT-BTC (Điều 4 sửa đổi Điều 6 TT78/2014/TT-BTC) quy định các khoản chi được trừ khi tính thuế TNDN và ban hành Mẫu 01/TNDN.
- Luật Quản lý thuế 2019 và Nghị định 123/2020/NĐ-CP về hóa đơn, chứng từ.
- Thông tư 40/2021/TT-BTC hướng dẫn thuế GTGT, thuế TNCN đối với hộ kinh doanh, cá nhân kinh doanh (phân biệt nông dân trực tiếp sản xuất với cá nhân thu gom thương mại).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin người bán (Nông dân)** | Họ tên, số CCCD/CMND, địa chỉ thường trú/nơi sản xuất và xác nhận là người trực tiếp trồng trọt, chăn nuôi, đánh bắt. |
| **Thông tin hàng hóa thu mua** | Tên nông sản, số lượng/trọng lượng, đơn giá thu mua theo giá thị trường tại thời điểm giao dịch và tổng thành tiền. |
| **Chứng từ thanh toán** | Phiếu chi tiền mặt có chữ ký nhận tiền của người bán hoặc ủy nhiệm chi chuyển khoản vào đúng tài khoản chính chủ của nông dân. |
| **Chứng từ nhập kho & cân hàng** | Phiếu cân, biên bản giao nhận hàng hóa, phiếu nhập kho có chữ ký của thủ kho và người giao hàng. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin người bán (Nông dân)": "<Họ tên, số CCCD/CMND, địa chỉ thường trú/nơi sản>",
  "Thông tin hàng hóa thu mua": "<Tên nông sản, số lượng/trọng lượng, đơn giá thu >",
  "Chứng từ thanh toán": "<Phiếu chi tiền mặt có chữ ký nhận tiền của người>",
  "Chứng từ nhập kho & cân hàng": "<Phiếu cân, biên bản giao nhận hàng hóa, phiếu nh>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác minh tư cách người bán thuộc diện được lập Mẫu 01/TNDN
  - Kiểm tra đối tượng bán hàng: chỉ áp dụng khi mua trực tiếp của người nông dân, ngư dân trực tiếp sản xuất/đánh bắt bán ra (không phải thương lái mua đi bán lại).
  - Nếu người bán là thương lái hoặc hộ kinh doanh có doanh thu trên ngưỡng chịu thuế (100 triệu đồng/năm, hoặc ngưỡng mới theo luật hiện hành), yêu cầu họ xuất hóa đơn hoặc liên hệ cơ quan thuế cấp hóa đơn lẻ.

### Bước 2: Thu thập bộ chứng từ gốc tại điểm thu mua
  - Photo hoặc chụp ảnh CCCD của người bán, lập Giấy cam kết người trực tiếp sản xuất (ghi rõ địa điểm vườn/ao/ruộng) hoặc Hợp đồng thu mua nông sản.
  - Lập Phiếu cân hàng, Biên bản giao nhận và Phiếu nhập kho ghi rõ ngày giờ, khối lượng tạp chất, khối lượng tịnh và đơn giá.

### Bước 3: Thực hiện thanh toán và lưu chứng từ chi tiền khớp số liệu
  - Thanh toán chuyển khoản trực tiếp vào tài khoản mang tên người bán (ưu tiên tuyệt đối để tăng tính minh bạch, ngay cả với giao dịch dưới 20 triệu đồng) hoặc lập Phiếu chi tiền mặt có đầy đủ chữ ký.
  - Đảm bảo tổng số tiền trên Phiếu chi/Ủy nhiệm chi khớp 100% với thành tiền trên Bảng kê.

### Bước 4: Lập Bảng kê Mẫu 01/TNDN đúng chuẩn Thông tư 78/2014/TT-BTC
  - Điền đầy đủ các cột: Ngày tháng mua, Tên/Địa chỉ/Số CCCD người bán, Tên mặt hàng, Số lượng, Đơn giá, Tổng giá thanh toán.
  - Ghi rõ lý do lập bảng kê (mua nông sản trực tiếp của người sản xuất không có hóa đơn) và trình Giám đốc/Người đại diện theo pháp luật ký duyệt, đóng dấu.

### Bước 5: Kiểm tra tính hợp lý giá thị trường và lưu trữ giải trình thuế
  - Đối chiếu đơn giá thu mua trên bảng kê với mặt bằng giá nông sản địa phương cùng thời điểm (tránh kê khống giá cao bất thường để tăng chi phí).
  - Đóng tập bộ hồ sơ theo từng đợt thu mua (Mẫu 01/TNDN + Phiếu chi/UNC + Phiếu nhập kho + Bản sao CCCD/Hợp đồng) để sẵn sàng giải trình.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Điều kiện được trừ thuế TNDN (TT 96/2015/TT-BTC): Bảng kê 01/TNDN chỉ hợp lệ khi có chứng từ thanh toán (không bắt buộc thanh toán không dùng tiền mặt kể cả trên 20 triệu đồng đối với trường hợp mua trực tiếp của nông dân, tuy nhiên chuyển khoản vẫn được khuyến khích mạnh mẽ để tránh rủi ro).
- Mức giá thu mua hợp lý: Đơn giá trên Bảng kê 01/TNDN không được cao hơn giá thị trường tại thời điểm mua (cơ quan thuế có quyền ấn định lại nếu phát hiện nâng khống giá).
- Phân biệt ranh giới thương lái: Nếu một cá nhân bán khối lượng khổng lồ vượt quá năng lực canh tác thực tế của hộ gia đình (ví dụ 1 hộ bán 500 tấn tiêu/năm), cơ quan thuế sẽ xác định là thương lái và loại chi phí Mẫu 01/TNDN.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Mua hàng từ thương lái thu gom nhưng vẫn lập Bảng kê 01/TNDN dưới tên các hộ nông dân (hoặc lấy CCCD người nhà đứng tên), dễ bị thuế phát hiện khi đối chiếu dòng tiền và sản lượng vùng trồng.
- [!] Bảng kê thiếu chữ ký người lập, thiếu chữ ký phê duyệt của Giám đốc hoặc thiếu số CCCD/địa chỉ cụ thể của người bán.
- [!] Giá thu mua trên bảng kê cao bất thường so với giá sàn nông sản cùng ngày mà không có giải trình về chất lượng đặc biệt.

### Checklist đầu ra bắt buộc
- [ ] Mẫu Bảng kê thu mua hàng hóa không có hóa đơn (Mẫu 01/TNDN) chuẩn Thông tư 78/2014/TT-BTC
- [ ] Mẫu Giấy xác nhận người trực tiếp sản xuất nông lâm thủy sản (đính kèm bộ hồ sơ)
- [ ] Bộ checklist 05 chứng từ đi kèm bắt buộc để bảo vệ chi phí giá vốn khi thanh tra thuế
- [ ] Bảng phân biệt giao dịch được dùng Mẫu 01/TNDN với giao dịch phải lấy hóa đơn điện tử

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/agr-direct-farmer-purchase-01tndn.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\agr-direct-farmer-purchase-01tndn` (Windows) hoặc `~/.gemini/config/plugins/agr-direct-farmer-purchase-01tndn` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/agr-direct-farmer-purchase-01tndn/` vào `.agents/skills/agr-direct-farmer-purchase-01tndn` hoặc `.claude/skills/agr-direct-farmer-purchase-01tndn`.

### Cấu trúc tệp trong Repository
```text
agr-direct-farmer-purchase-01tndn/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/agr-direct-farmer-purchase-01tndn/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
