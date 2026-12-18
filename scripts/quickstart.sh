#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="383"
SKILL_SLUG="agr-direct-farmer-purchase-01tndn"
REPO_URL="https://github.com/vbc-official/agr-direct-farmer-purchase-01tndn.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin người bán (Nông dân)" "Họ tên, số CCCD/CMND, địa chỉ thường trú/nơi sản xuất và xác nhận là người trực tiếp trồng trọt, chăn nuôi, đánh bắt."
  printf '  - %s: %s\n' "Thông tin hàng hóa thu mua" "Tên nông sản, số lượng/trọng lượng, đơn giá thu mua theo giá thị trường tại thời điểm giao dịch và tổng thành tiền."
  printf '  - %s: %s\n' "Chứng từ thanh toán" "Phiếu chi tiền mặt có chữ ký nhận tiền của người bán hoặc ủy nhiệm chi chuyển khoản vào đúng tài khoản chính chủ của nông dân."
  printf '  - %s: %s\n' "Chứng từ nhập kho & cân hàng" "Phiếu cân, biên bản giao nhận hàng hóa, phiếu nhập kho có chữ ký của thủ kho và người giao hàng."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Mẫu Bảng kê thu mua hàng hóa không có hóa đơn (Mẫu 01/TNDN) chuẩn Thông tư 78/2014/TT-BTC"
  printf '%s\n' "2. [ ] Mẫu Giấy xác nhận người trực tiếp sản xuất nông lâm thủy sản (đính kèm bộ hồ sơ)"
  printf '%s\n' "3. [ ] Bộ checklist 05 chứng từ đi kèm bắt buộc để bảo vệ chi phí giá vốn khi thanh tra thuế"
  printf '%s\n' "4. [ ] Bảng phân biệt giao dịch được dùng Mẫu 01/TNDN với giao dịch phải lấy hóa đơn điện tử"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
