using System;
using System.IO;
using System.Drawing;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System.Reflection;

[assembly: AssemblyVersion("1.2.0.0")]
[assembly: AssemblyProduct("LightEditor Desktop")]
[assembly: AssemblyTitle("光线编辑器 R7")]
sealed class Studio : Form {
    const string Home = "https://editor.lighteditor.invalid/index.html";
    readonly WebView2 view = new WebView2();
    FormWindowState previous;
    Rectangle normal;
    bool full;
    [STAThread] static void Main(){
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new Studio());
    }
    Studio(){
        Text="光线编辑器  ·  LightEditor R7";
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor=Color.FromArgb(24,24,26);
        StartPosition=FormStartPosition.CenterScreen;
        MinimumSize=new Size(800,510);
        Size=new Size(1200,760);
        WindowState=FormWindowState.Maximized;
        view.DefaultBackgroundColor=BackColor;
        view.Dock=DockStyle.Fill;
        Controls.Add(view);
    }
    void Fit(){
        if(view.CoreWebView2==null || view.Width<1 || WindowState==FormWindowState.Minimized)return;
        using(var g=CreateGraphics()){
            double ratio=96.0/g.DpiX;
            view.ZoomFactor=Math.Max(.3,Math.Min(1,Math.Min(view.Width*ratio/1130,view.Height*ratio/655)));
        }
    }
    void Fullscreen(bool on){
        if(full==on)return;
        full=on;
        if(on){
            var screen=Screen.FromControl(this);
            previous=WindowState;
            normal=previous==FormWindowState.Normal?Bounds:RestoreBounds;
            WindowState=FormWindowState.Normal;
            FormBorderStyle=FormBorderStyle.None;
            Bounds=screen.Bounds;
        }else{
            FormBorderStyle=FormBorderStyle.Sizable;
            Bounds=normal;
            WindowState=previous;
        }
    }
    protected override async void OnShown(EventArgs args){
        base.OnShown(args);
        try{
            string root=Path.Combine(Application.StartupPath,"editor");
            if(!File.Exists(Path.Combine(root,"index.html")))throw new FileNotFoundException("请重新安装，缺少编辑器资源。");
            string profile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"LightEditorR7","WebView2");
            var env=await CoreWebView2Environment.CreateAsync(null,profile);
            if(IsDisposed)return;
            await view.EnsureCoreWebView2Async(env);
            if(IsDisposed)return;
            var core=view.CoreWebView2;
            core.SetVirtualHostNameToFolderMapping("editor.lighteditor.invalid",root,CoreWebView2HostResourceAccessKind.Deny);
            core.Settings.AreDefaultContextMenusEnabled=false;
            core.Settings.AreBrowserAcceleratorKeysEnabled=false;
            core.Settings.IsZoomControlEnabled=false;
            core.Settings.IsStatusBarEnabled=false;
            core.Settings.IsWebMessageEnabled=false;
            core.Settings.AreHostObjectsAllowed=false;
            core.NavigationStarting+=(s,e)=>{if(e.Uri!=Home)e.Cancel=true;};
            core.NewWindowRequested+=(s,e)=>e.Handled=true;
            core.ContainsFullScreenElementChanged+=delegate{Fullscreen(core.ContainsFullScreenElement);};
            core.NavigationCompleted+=(s,e)=>{
                if(!e.IsSuccess && !IsDisposed)MessageBox.Show(this,"无法加载编辑器。"+e.WebErrorStatus,Text);
            };
            view.Resize+=delegate{Fit();};
            Fit();
            core.Navigate(Home);
            view.Focus();
        }catch(WebView2RuntimeNotFoundException){
            if(MessageBox.Show("此电脑缺少 Microsoft Edge WebView2 Runtime。打开微软下载页面？","光线编辑器",MessageBoxButtons.YesNo)==DialogResult.Yes)
                System.Diagnostics.Process.Start("https://developer.microsoft.com/microsoft-edge/webview2/");
            Close();
        }catch(Exception ex){
            if(!IsDisposed){MessageBox.Show(this,ex.Message,Text);Close();}
        }
    }
}
