<#
.SYNOPSIS
PowerShell runner for standalone skill repository agr-direct-farmer-purchase-01tndn.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/agr-direct-farmer-purchase-01tndn'
)

$ErrorActionPreference = 'Stop'
$SkillId = '383'
$SkillSlug = 'agr-direct-farmer-purchase-01tndn'
$RepoUrl = 'https://github.com/vbc-official/agr-direct-farmer-purchase-01tndn.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin người bán (Nông dân)'; Detail = 'Họ tên, số CCCD/CMND, địa chỉ thường trú/nơi sản xuất và xác nhận là người trực tiếp trồng trọt, chăn nuôi, đánh bắt.' },
    @{ Field = 'Thông tin hàng hóa thu mua'; Detail = 'Tên nông sản, số lượng/trọng lượng, đơn giá thu mua theo giá thị trường tại thời điểm giao dịch và tổng thành tiền.' },
    @{ Field = 'Chứng từ thanh toán'; Detail = 'Phiếu chi tiền mặt có chữ ký nhận tiền của người bán hoặc ủy nhiệm chi chuyển khoản vào đúng tài khoản chính chủ của nông dân.' },
    @{ Field = 'Chứng từ nhập kho & cân hàng'; Detail = 'Phiếu cân, biên bản giao nhận hàng hóa, phiếu nhập kho có chữ ký của thủ kho và người giao hàng.' }
)
$Checklist = @(
    'Mẫu Bảng kê thu mua hàng hóa không có hóa đơn (Mẫu 01/TNDN) chuẩn Thông tư 78/2014/TT-BTC',
    'Mẫu Giấy xác nhận người trực tiếp sản xuất nông lâm thủy sản (đính kèm bộ hồ sơ)',
    'Bộ checklist 05 chứng từ đi kèm bắt buộc để bảo vệ chi phí giá vốn khi thanh tra thuế',
    'Bảng phân biệt giao dịch được dùng Mẫu 01/TNDN với giao dịch phải lấy hóa đơn điện tử'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Lập Bảng kê thu mua nông sản trực tiếp từ nông dân (Mẫu 01/TNDN)'
            Category = 'Nông nghiệp, OCOP, HTX & ESG Xanh'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
