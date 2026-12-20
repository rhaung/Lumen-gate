param(
  [string]$ExtensionId = ""
)

$ErrorActionPreference = "Stop"

$HostName = "com.lumengate.guard"
$HostDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $HostDir
$ExtDir = Join-Path $RepoRoot "chrome-extension"
$BatPath = Join-Path $HostDir "lumen_guard_host.bat"
$ManifestPath = Join-Path $HostDir "$HostName.json"

function Get-ChromiumUnpackedId([string]$PathStr) {
  $full = [System.IO.Path]::GetFullPath($PathStr).TrimEnd('\')
  # Chromium Windows GenerateIdForPath hashes UTF-16LE bytes of the normalized path
  $bytes = [System.Text.Encoding]::Unicode.GetBytes($full)
  $sha = [System.Security.Cryptography.SHA256]::Create()
  $hash = $sha.ComputeHash($bytes)
  $chars = New-Object System.Text.StringBuilder
  for ($i = 0; $i -lt 16; $i++) {
    $hi = ($hash[$i] -shr 4) -band 0x0F
    $lo = $hash[$i] -band 0x0F
    [void]$chars.Append([char]([int][char]'a' + $hi))
    [void]$chars.Append([char]([int][char]'a' + $lo))
  }
  return $chars.ToString()
}

$origins = New-Object System.Collections.Generic.HashSet[string]

if ($ExtensionId -and $ExtensionId -match "^[a-p]{32}$") {
  [void]$origins.Add("chrome-extension://$ExtensionId/")
}

# Add deterministic unpacked extension ID for this folder
$computedId = Get-ChromiumUnpackedId $ExtDir
[void]$origins.Add("chrome-extension://$computedId/")

# Also detect any installed Lumen Gate extension ID in Chrome user profiles
$chromeUserData = Join-Path $env:LOCALAPPDATA "Google\Chrome\User Data"
if (Test-Path $chromeUserData) {
  $prefFiles = Get-ChildItem -Path $chromeUserData -Directory -ErrorAction SilentlyContinue |
    ForEach-Object {
      @(
        (Join-Path $_.FullName "Preferences"),
        (Join-Path $_.FullName "Secure Preferences")
      )
    } | Where-Object { Test-Path $_ }

  foreach ($pf in $prefFiles) {
    try {
      $json = Get-Content -Path $pf -Raw -Encoding UTF8 | ConvertFrom-Json
      $settings = $json.extensions.settings
      if ($null -ne $settings) {
        foreach ($prop in $settings.PSObject.Properties) {
          $ext = $prop.Value
          $extPath = if ($ext.path) { [string]$ext.path } else { "" }
          $extName = if ($ext.manifest -and $ext.manifest.name) { [string]$ext.manifest.name } else { "" }
          if (
            ($extPath -and $extPath.TrimEnd('\') -ieq $ExtDir.TrimEnd('\')) -or
            ($extName -eq "Lumen Gate")
          ) {
            if ($prop.Name -match "^[a-p]{32}$") {
              [void]$origins.Add("chrome-extension://$($prop.Name)/")
            }
          }
        }
      }
    } catch {
      # Ignore unreadable/locked profile files
    }
  }
}

$manifestObj = [ordered]@{
  name            = $HostName
  description     = "Lumen Gate Windows Guard Native Messaging Host"
  path            = $BatPath
  type            = "stdio"
  allowed_origins = @($origins)
}

$manifestJson = $manifestObj | ConvertTo-Json -Depth 4
[System.IO.File]::WriteAllText($ManifestPath, $manifestJson, (New-Object System.Text.UTF8Encoding($false)))

$regPath = "HKCU:\Software\Google\Chrome\NativeMessagingHosts\$HostName"
New-Item -Path $regPath -Force | Out-Null
Set-ItemProperty -Path $regPath -Name "(default)" -Value $ManifestPath

Write-Output "Installed $HostName -> $ManifestPath"
Write-Output "Allowed origins: $(@($origins) -join ', ')"
