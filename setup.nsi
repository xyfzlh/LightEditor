Unicode true
!include "MUI2.nsh"
!include "x64.nsh"
!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\LightEditor.R7"
Name "光线编辑器 R7"
OutFile "LightEditor-1.2.0-R7-x64-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\LightEditorR7"
RequestExecutionLevel user
ManifestSupportedOS all
SetCompressor /FINAL zlib
CRCCheck force
VIProductVersion "1.2.0.0"
VIAddVersionKey /LANG=2052 "ProductName" "LightEditor R7"
VIAddVersionKey /LANG=2052 "FileVersion" "1.2.0.0"
VIAddVersionKey /LANG=2052 "FileDescription" "光线编辑器 R7 安装程序"
VIAddVersionKey /LANG=2052 "LegalCopyright" "LightEditor"
!define MUI_ICON "app.ico"
!define MUI_UNICON "app.ico"
!define MUI_WELCOMEPAGE_TEXT "将为当前用户安装光线编辑器 R7。请先退出已运行的 R7 窗口。$\r$\n$\r$\n需要 Microsoft Edge WebView2 运行时。已安装的 1.0 原生版可继续使用。"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_RUN "$INSTDIR\LightEditor.exe"
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "SimpChinese"
Function .onInit
 ${IfNot} ${RunningX64}
 MessageBox MB_OK "需要 64 位 Windows。"
 Abort
 ${EndIf}
FunctionEnd
Section
 SetOutPath "$INSTDIR"
 File /r "dist\*"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 CreateShortcut "$DESKTOP\光线编辑器 R7.lnk" "$INSTDIR\LightEditor.exe"
 CreateShortcut "$SMPROGRAMS\光线编辑器 R7.lnk" "$INSTDIR\LightEditor.exe"
 WriteRegStr HKCU "${KEY}" "DisplayName" "光线编辑器 R7"
 WriteRegStr HKCU "${KEY}" "DisplayVersion" "1.2.0"
 WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\LightEditor.exe"
 WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
 Delete "$DESKTOP\光线编辑器 R7.lnk"
 Delete "$SMPROGRAMS\光线编辑器 R7.lnk"
 Delete "$INSTDIR\LightEditor.exe"
 Delete "$INSTDIR\Microsoft.Web.WebView2.Core.dll"
 Delete "$INSTDIR\Microsoft.Web.WebView2.WinForms.dll"
 Delete "$INSTDIR\WebView2Loader.dll"
 Delete "$INSTDIR\LICENSE.txt"
 Delete "$INSTDIR\editor\index.html"
 RMDir "$INSTDIR\editor"
 Delete "$INSTDIR\licenses\*.txt"
 RMDir "$INSTDIR\licenses"
 Delete "$INSTDIR\Uninstall.exe"
 RMDir "$INSTDIR"
 DeleteRegKey HKCU "${KEY}"
SectionEnd
