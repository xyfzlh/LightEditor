param([string]$NSIS = "${env:ProgramFiles(x86)}\NSIS\makensis.exe")
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$csc = "$env:windir\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
& $csc /nologo /codepage:65001 /optimize+ /platform:x64 /target:winexe /win32icon:app.ico /win32manifest:application.manifest /out:dist\LightEditor.exe /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:dist\Microsoft.Web.WebView2.Core.dll /reference:dist\Microsoft.Web.WebView2.WinForms.dll Main.cs
if ($LASTEXITCODE) {throw 'Compilation failed'}
& $NSIS /V3 /INPUTCHARSET UTF8 setup.nsi
if ($LASTEXITCODE) {throw 'Installer build failed'}
