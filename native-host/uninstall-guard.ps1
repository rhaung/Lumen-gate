$HostName = "com.lumengate.guard"
$regPath = "HKCU:\Software\Google\Chrome\NativeMessagingHosts\$HostName"
if (Test-Path $regPath) {
  Remove-Item -Path $regPath -Recurse -Force
  Write-Output "Uninstalled $HostName from $regPath"
} else {
  Write-Output "$HostName is not registered."
}
