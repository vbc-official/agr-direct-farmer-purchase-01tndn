#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "383",
  "slug": "agr-direct-farmer-purchase-01tndn",
  "title": "Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)",
  "description": "Hướng dẫn lập đúng, đủ và hợp pháp Bảng kê thu mua hàng hóa, dịch vụ mua vào không có hóa đơn (Mẫu 01/TNDN) khi doanh nghiệp hoặc Hợp tác xã mua nông, lâm, thủy sản trực tiếp từ người nông dân tự sản xuất bán ra.",
  "category": "Nông nghiệp, OCOP, HTX & ESG Xanh",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông tin người bán (Nông dân)",
      "detail": "Họ tên, số CCCD/CMND, địa chỉ thường trú/nơi sản xuất và xác nhận là người trực tiếp trồng trọt, chăn nuôi, đánh bắt."
    },
    {
      "field": "Thông tin hàng hóa thu mua",
      "detail": "Tên nông sản, số lượng/trọng lượng, đơn giá thu mua theo giá thị trường tại thời điểm giao dịch và tổng thành tiền."
    },
    {
      "field": "Chứng từ thanh toán",
      "detail": "Phiếu chi tiền mặt có chữ ký nhận tiền của người bán hoặc ủy nhiệm chi chuyển khoản vào đúng tài khoản chính chủ của nông dân."
    },
    {
      "field": "Chứng từ nhập kho & cân hàng",
      "detail": "Phiếu cân, biên bản giao nhận hàng hóa, phiếu nhập kho có chữ ký của thủ kho và người giao hàng."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác minh tư cách người bán thuộc diện được lập Mẫu 01/TNDN",
      "actions": [
        "Kiểm tra đối tượng bán hàng: chỉ áp dụng khi mua trực tiếp của người nông dân, ngư dân trực tiếp sản xuất/đánh bắt bán ra (không phải thương lái mua đi bán lại).",
        "Nếu người bán là thương lái hoặc hộ kinh doanh có doanh thu trên ngưỡng chịu thuế (100 triệu đồng/năm, hoặc ngưỡng mới theo luật hiện hành), yêu cầu họ xuất hóa đơn hoặc liên hệ cơ quan thuế cấp hóa đơn lẻ."
      ]
    },
    {
      "stepTitle": "Thu thập bộ chứng từ gốc tại điểm thu mua",
      "actions": [
        "Photo hoặc chụp ảnh CCCD của người bán, lập Giấy cam kết người trực tiếp sản xuất (ghi rõ địa điểm vườn/ao/ruộng) hoặc Hợp đồng thu mua nông sản.",
        "Lập Phiếu cân hàng, Biên bản giao nhận và Phiếu nhập kho ghi rõ ngày giờ, khối lượng tạp chất, khối lượng tịnh và đơn giá."
      ]
    },
    {
      "stepTitle": "Thực hiện thanh toán và lưu chứng từ chi tiền khớp số liệu",
      "actions": [
        "Thanh toán chuyển khoản trực tiếp vào tài khoản mang tên người bán (ưu tiên tuyệt đối để tăng tính minh bạch, ngay cả với giao dịch dưới 20 triệu đồng) hoặc lập Phiếu chi tiền mặt có đầy đủ chữ ký.",
        "Đảm bảo tổng số tiền trên Phiếu chi/Ủy nhiệm chi khớp 100% với thành tiền trên Bảng kê."
      ]
    },
    {
      "stepTitle": "Lập Bảng kê Mẫu 01/TNDN đúng chuẩn Thông tư 78/2014/TT-BTC",
      "actions": [
        "Điền đầy đủ các cột: Ngày tháng mua, Tên/Địa chỉ/Số CCCD người bán, Tên mặt hàng, Số lượng, Đơn giá, Tổng giá thanh toán.",
        "Ghi rõ lý do lập bảng kê (mua nông sản trực tiếp của người sản xuất không có hóa đơn) và trình Giám đốc/Người đại diện theo pháp luật ký duyệt, đóng dấu."
      ]
    },
    {
      "stepTitle": "Kiểm tra tính hợp lý giá thị trường và lưu trữ giải trình thuế",
      "actions": [
        "Đối chiếu đơn giá thu mua trên bảng kê với mặt bằng giá nông sản địa phương cùng thời điểm (tránh kê khống giá cao bất thường để tăng chi phí).",
        "Đóng tập bộ hồ sơ theo từng đợt thu mua (Mẫu 01/TNDN + Phiếu chi/UNC + Phiếu nhập kho + Bản sao CCCD/Hợp đồng) để sẵn sàng giải trình."
      ]
    }
  ],
  "rules": [
    "Điều kiện được trừ thuế TNDN (TT 96/2015/TT-BTC): Bảng kê 01/TNDN chỉ hợp lệ khi có chứng từ thanh toán (không bắt buộc thanh toán không dùng tiền mặt kể cả trên 20 triệu đồng đối với trường hợp mua trực tiếp của nông dân, tuy nhiên chuyển khoản vẫn được khuyến khích mạnh mẽ để tránh rủi ro).",
    "Mức giá thu mua hợp lý: Đơn giá trên Bảng kê 01/TNDN không được cao hơn giá thị trường tại thời điểm mua (cơ quan thuế có quyền ấn định lại nếu phát hiện nâng khống giá).",
    "Phân biệt ranh giới thương lái: Nếu một cá nhân bán khối lượng khổng lồ vượt quá năng lực canh tác thực tế của hộ gia đình (ví dụ 1 hộ bán 500 tấn tiêu/năm), cơ quan thuế sẽ xác định là thương lái và loại chi phí Mẫu 01/TNDN."
  ],
  "pitfalls": [
    "Mua hàng từ thương lái thu gom nhưng vẫn lập Bảng kê 01/TNDN dưới tên các hộ nông dân (hoặc lấy CCCD người nhà đứng tên), dễ bị thuế phát hiện khi đối chiếu dòng tiền và sản lượng vùng trồng.",
    "Bảng kê thiếu chữ ký người lập, thiếu chữ ký phê duyệt của Giám đốc hoặc thiếu số CCCD/địa chỉ cụ thể của người bán.",
    "Giá thu mua trên bảng kê cao bất thường so với giá sàn nông sản cùng ngày mà không có giải trình về chất lượng đặc biệt."
  ],
  "checklist": [
    "Mẫu Bảng kê thu mua hàng hóa không có hóa đơn (Mẫu 01/TNDN) chuẩn Thông tư 78/2014/TT-BTC",
    "Mẫu Giấy xác nhận người trực tiếp sản xuất nông lâm thủy sản (đính kèm bộ hồ sơ)",
    "Bộ checklist 05 chứng từ đi kèm bắt buộc để bảo vệ chi phí giá vốn khi thanh tra thuế",
    "Bảng phân biệt giao dịch được dùng Mẫu 01/TNDN với giao dịch phải lấy hóa đơn điện tử"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
