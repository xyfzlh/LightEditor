using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using System.Reflection;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
[assembly:AssemblyTitle("Light Editor")]
[assembly:AssemblyProduct("光照修改器")]
[assembly:AssemblyVersion("0.0.1.0")]
[assembly:AssemblyInformationalVersion("0.0.1 demo")]
class Editor : Form {
 const string home="https://lighteditor.example/editor.html";
 readonly WebView2 view=new WebView2();
 readonly bool cpu, test;
 [STAThread] static void Main(string[] args){
  Application.EnableVisualStyles();
  Application.SetCompatibleTextRenderingDefault(false);
  Application.Run(new Editor(args));
 }
 Editor(string[] args){
  cpu=Array.IndexOf(args,"--cpu")>=0;
  test=Array.IndexOf(args,"--smoke")>=0;
  Text="光照修改器  0.0.1 demo"+(cpu?"  · CPU":"");
  BackColor=Color.FromArgb(27,27,29);
  MinimumSize=new Size(900,620);
  WindowState=FormWindowState.Maximized;
  view.DefaultBackgroundColor=BackColor;
  view.Dock=DockStyle.Fill; Controls.Add(view);
  Shown+=Start;
 }
 void Fail(string error){
  Environment.ExitCode=1;
  if(!test)MessageBox.Show(this,error+"\n\n请完整解压便携包，并安装 Microsoft Edge WebView2 Runtime。\nIf graphics fail, run LightEditor.exe --cpu.\nhttps://developer.microsoft.com/microsoft-edge/webview2/",Text);
  Close();
 }
 async void Start(object sender,EventArgs args){
  try{
   string path=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"app");
   if(!File.Exists(Path.Combine(path,"editor.html")))throw new IOException("缺少 app/editor.html");
   string profile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"LightEditor",cpu?"CPU":"GPU");
   var opt=new CoreWebView2EnvironmentOptions(cpu?"--disable-gpu":"--force_high_performance_gpu --enable-gpu-rasterization");
   var env=await CoreWebView2Environment.CreateAsync(null,profile,opt);
   await view.EnsureCoreWebView2Async(env);
   var core=view.CoreWebView2;
   core.Settings.AreHostObjectsAllowed=false;
   core.Settings.IsWebMessageEnabled=false;
   core.Settings.AreDefaultContextMenusEnabled=false;
   core.Settings.AreDevToolsEnabled=false;
   core.SetVirtualHostNameToFolderMapping("lighteditor.example",path,CoreWebView2HostResourceAccessKind.Deny);
   core.NavigationStarting+=(s,e)=>{e.Cancel=e.Uri!=home;};
   core.NewWindowRequested+=(s,e)=>{e.Handled=true;};
   if(cpu)await core.AddScriptToExecuteOnDocumentCreatedAsync("window.forceCPU=true");
   core.NavigationCompleted+=async(s,e)=>{
    if(!e.IsSuccess){Fail(e.WebErrorStatus.ToString());return;}
    if(test){
     try{Environment.ExitCode=(await core.ExecuteScriptAsync("!!(document.querySelector('#localeChoice') && typeof render==='function' && typeof drawRig==='function' && document.querySelector('#lamps select'))"))=="true"?0:2;}
     catch{Environment.ExitCode=3;}
     Close();
    }
   };
   core.Navigate(home);
  }catch(Exception e){Fail(e.Message);}
 }
}
