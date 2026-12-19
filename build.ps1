param([switch]$Smoke)
$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$ver='1.0.3537.50'
$hash='5ea526bbd728adda0da4d31219267e96460494a427e4894c4e09d9f320f4b9aa'
$dest='dist/LightEditor'
if(Test-Path $dest){Remove-Item $dest -Recurse -Force}
New-Item -ItemType Directory -Force -Path $dest,cache | Out-Null
$pkg="cache/webview-$ver.zip"
if(!(Test-Path $pkg)){
 [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12
 Invoke-WebRequest "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$ver/microsoft.web.webview2.$ver.nupkg" -OutFile $pkg -UseBasicParsing
}
if((Get-FileHash $pkg).Hash -ne $hash){throw 'SDK hash mismatch'}
Expand-Archive $pkg cache/sdk -Force
Copy-Item cache/sdk/lib/net462/Microsoft.Web.WebView2.Core.dll,cache/sdk/lib/net462/Microsoft.Web.WebView2.WinForms.dll,cache/sdk/runtimes/win-x64/native/WebView2Loader.dll $dest
Copy-Item licenses,README.md,THIRD_PARTY.md,SafeMode.cmd $dest -Recurse
New-Item -ItemType Directory -Path "$dest/app" | Out-Null
Copy-Item app/gpu.js "$dest/app"
$page=[IO.File]::ReadAllText((Join-Path $PSScriptRoot 'index.html'))
$models= (0..4 | ForEach-Object { [IO.File]::ReadAllText((Join-Path $PSScriptRoot "models/0$_.bin")) }) -join ''
$models=$models.Substring(0,86489131)
$anchor='<script>drawRig()</script>'
if(-not $page.Contains($anchor)){throw "Missing editor anchor"}
$page=$page.Replace($anchor, $models+$anchor).Replace('<link rel="manifest" href="manifest.webmanifest">','<script src="gpu.js"></script>')
$page=$page.Replace("if('serviceWorker'in navigator)","if(false)")
[IO.File]::WriteAllText((Join-Path $PSScriptRoot "$dest/app/editor.html"),$page,[Text.UTF8Encoding]::new($false))
$csc="$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
& $csc /nologo /target:winexe /platform:x64 /optimize+ /codepage:65001 "/out:$dest/LightEditor.exe" /r:System.Windows.Forms.dll /r:System.Drawing.dll "/r:$dest/Microsoft.Web.WebView2.Core.dll" "/r:$dest/Microsoft.Web.WebView2.WinForms.dll" LightEditor.cs
if($LASTEXITCODE){throw 'Compilation failed'}
if($Smoke){
 $proc=Start-Process "$dest/LightEditor.exe" -ArgumentList '--smoke' -PassThru
 if(!$proc.WaitForExit(90000)){$proc.Kill();throw 'Startup timeout'}
 if($proc.ExitCode -ne 0){throw "Smoke test failed $($proc.ExitCode)"}
}
$zip='LightEditor-0.0.1-demo-win-x64.zip'
Compress-Archive $dest "dist/$zip" -Force
"$((Get-FileHash "dist/$zip").Hash.ToLower())  $zip" | Set-Content dist/SHA256SUMS.txt -Encoding ascii
