# 重建离线便携版并同步到 U 盘
# 用法：右键“使用 PowerShell 运行”，或 powershell -ExecutionPolicy Bypass -File sync-portable.ps1
param(
  [string]$Drive = '',
  [switch]$NoUsb
)
$ErrorActionPreference = 'Stop'
$site = $PSScriptRoot
$portable = Join-Path $site 'portable'
if (-not (Test-Path $portable)) { throw '没有找到 portable 目录' }

# 1. 始终先把网站最新游戏文件同步进便携版
robocopy (Join-Path $site 'games') (Join-Path $portable 'games') /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
Copy-Item (Join-Path $site '2027.html') (Join-Path $portable '2027.html') -Force
$info = @{
  name = '深渊游戏库离线便携版'
  generatedAt = (Get-Date).ToString('o')
  gameFiles = (Get-ChildItem (Join-Path $portable 'games') -Recurse -File).Count
  note = '纯静态本地版：不依赖数据库与网络'
} | ConvertTo-Json -Depth 3
Set-Content -LiteralPath (Join-Path $portable 'build-info.json') -Value $info -Encoding UTF8
Write-Host '便携版内容已更新：' $portable

# 同时刷新桌面上的便携版副本，方便直接打开或手动复制
$staging = Join-Path $env:USERPROFILE 'Desktop\深渊游戏库离线便携版'
New-Item -ItemType Directory -Force -Path $staging | Out-Null
robocopy $portable $staging /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "刷新桌面便携版失败，robocopy 退出码 $LASTEXITCODE" }
Write-Host '桌面便携版已更新：' $staging

if ($NoUsb) { exit 0 }

# 2. 查找 U 盘：优先用户指定的盘符，其次可移动磁盘，最后尝试 E:
$target = $null
if ($Drive) {
  $d = $Drive.TrimEnd('\').TrimEnd(':')
  if (Test-Path ($d + ':\')) { $target = $d + ':' }
} else {
  $vols = Get-CimInstance Win32_LogicalDisk -ErrorAction SilentlyContinue | Where-Object { $_.DriveType -eq 2 -and $_.DriveLetter }
  if ($vols) { $target = ($vols | Select-Object -First 1).DeviceID }
  if (-not $target -and (Test-Path 'E:\')) {
    $wmi = Get-CimInstance Win32_LogicalDisk -Filter "DeviceID='E:'" -ErrorAction SilentlyContinue
    if ($wmi) { $target = 'E:' }
  }
}
if (-not $target) {
  Write-Host '未检测到已插入的 U 盘。便携版已在网站 portable 目录准备好；插入 U 盘后再次运行本脚本即可写入。'
  exit 2
}

$dest = Join-Path ($target + '\') '深渊游戏库离线便携版'
New-Item -ItemType Directory -Force -Path $dest | Out-Null
robocopy $portable $dest /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "复制到 U 盘失败，robocopy 退出码 $LASTEXITCODE" }
Write-Host "已同步到 U 盘：$dest"
exit 0
