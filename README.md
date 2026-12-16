# Light Editor · 光照修改器

**0.0.1 demo**　·　Windows x64　·　[简体中文](#zh)　/　[English](#en)

<a id="zh"></a>

## 简体中文

光照修改器是一款在 Windows 上本地运行的人像布光工具。你可以在三维布光台上移动灯具，让柔光箱照亮面部，或在人物身后放一盏条形灯，观察发丝和衣物边缘的变化。

### 作者寄语

您好！我是一名喜欢摄影和画画的学生，借助 ChatGPT-6.3 Astra 构建了这个项目。在此之前，我没有编写过程序、做过软件项目、开发过应用或发布过开源应用，也没有专业级人像摄影的经验。

我的能力和经验有限。如果您遇到应用无法运行、布光效果不理想、性能不佳或数据损坏等问题，发现可能涉及侵权的内容，或有任何改进建议，欢迎在本仓库的 **Issues** 中告诉我。

衷心希望这个项目能帮到您。祝您使用愉快！

### 下载与运行

1. 打开本仓库的 **Releases**，找到 **0.0.1 demo**，在 **Assets** 中下载 `LightEditor-0.0.1-demo-win-x64.zip`。GitHub 自动生成的 **Source code** 压缩包需要自行编译。
2. 将整个压缩包解压到本地文件夹，保留 `app` 目录和全部 DLL，双击 **LightEditor.exe**。
3. 默认语言为简体中文。点击应用名称旁的语言图标，可切换繁體中文、English 或日本語。

| 项目 | 要求 |
| --- | --- |
| 目标系统 | Windows 10 / 11，x64 |
| 运行组件 | [.NET Framework 4.8](https://dotnet.microsoft.com/download/dotnet-framework/net48) 和 [WebView2 Evergreen Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) |
| 图形加速 | 自动优先使用 GPU。遇到黑屏或显示异常时，关闭应用后运行 `SafeMode.cmd` |

应用使用独立桌面窗口，无需手动启动浏览器或本地服务器。模型随便携包提供，照片在本机处理。安装缺失的运行组件可能需要联网。

> 当前为未签名的演示版。请从项目发布页获取文件，并保留原片。若发布页附有 `SHA256SUMS.txt`，可用下方命令核对压缩包。

### 第一次布光

1. 导入一张人像照片，等待人物分割和深度分析完成。
2. 默认第一盏灯亮度为 **0%**。将亮度调到约 **50%**，选择「柔光箱」，把照射目标设为「人物面部」。
3. 拖动灯具改变位置，拖动空白处旋转视角。减小「光线硬度」可让阴影边缘更柔和。
4. 如果背景也被照亮，勾选「仅照亮人物」。头发或衣物边界识别有误时，可用「局部蒙版画笔」修正。
5. 点击「查看原图」对比效果，再选择「导出」。默认输出原分辨率、质量 100% 的 JPG。

### 功能与限制

- **多灯布光**　八种灯罩配置，支持色温、RGB、光束范围、硬度及背景投影。
- **人物与材质**　分别调整面部、头发、衣物和下半身受光。单张照片的深度与光源方向是估计值，复杂遮挡可能导致误差。
- **RAW 工作流**　支持部分相机 RAW 文件。导出「原始文件」会保留原始数据和元数据，不写入布光效果。线性 DNG 由 8 位工作图转换，不能恢复传感器原始精度。
- **性能**　人物分割和部分色调处理优先使用 GPU。深度推理使用 WebAssembly，主要布光运算仍由 CPU 完成。显卡驱动、照片尺寸和灯具数量都会影响速度。

### 构建与反馈

在 Windows x64 上解压源码，在仓库根目录运行下方 PowerShell 构建命令。脚本下载并校验 WebView2 SDK，合并模型资源，编译桌面程序并执行启动检查。输出位于 `dist`。

请在 **Issues** 提供系统版本、显卡与驱动、照片格式、尺寸和复现步骤。公开反馈请使用可分享的样片，避免上传私人照片和含定位信息的原片。

<a id="en"></a>

## English

Light Editor is a local portrait relighting tool for Windows. Move a softbox toward a face or place a strip light behind the subject to see how the light catches hair and fabric edges.

### A note from the creator

Hello! I’m a student who loves photography and drawing. I built Light Editor with the help of ChatGPT-6.3 Astra. Before starting this project, I had never written code, worked on a software project, developed an app, or published an open-source application. I also had no experience with professional portrait photography.

I’m still learning. If the app won’t run, the lighting results fall short, you encounter performance issues or data corruption, or you notice a potential infringement of someone’s rights, please let me know by opening an issue in this repository’s **Issues** tab. I’d love to hear your suggestions for improvement, too.

I sincerely hope this project helps you. Enjoy using Light Editor!

### Download and run

1. Open **Releases** in this repository. Under **0.0.1 demo → Assets**, download `LightEditor-0.0.1-demo-win-x64.zip`. The automatic **Source code** archives require a build.
2. Extract the entire archive. Keep the `app` folder and all DLLs together, then run **LightEditor.exe**.
3. The interface starts in Simplified Chinese. Use the language icon next to the application name to switch to English, Traditional Chinese or Japanese.

| Component | Requirements |
| --- | --- |
| Target OS | Windows 10 or 11, x64 |
| Runtime | [.NET Framework 4.8](https://dotnet.microsoft.com/download/dotnet-framework/net48) and [WebView2 Evergreen Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) |
| Graphics | GPU preferred. If the window is black or rendering fails, close the app and run `SafeMode.cmd` |

The app opens in a dedicated desktop window. You do not need to launch a browser or local server. Models are bundled and photos are processed locally. Installing missing runtimes may require internet access.

> This demo is unsigned. Download it from the project release page and keep your original photos. If the release includes `SHA256SUMS.txt`, compare it with the checksum generated below.

### Your first lighting setup

1. Import a portrait and wait for subject segmentation and depth analysis.
2. The first light starts at **0% power**. Raise it to about **50%**, choose **Softbox** and aim at **Face**.
3. Drag the light to move it. Drag empty space to orbit the view. Reduce **Hardness** for softer shadow edges.
4. Enable **Subject only** to protect the background. Use **Local mask brush** to correct hair or clothing boundaries.
5. Select **Original** to compare, then **Export**. The default is a full-resolution JPG at 100% quality.

### Features and limitations

- **Multiple lights** with eight modifier configurations, color temperature, RGB, beam spread, hardness and cast shadows.
- **Subject and materials** with individual controls for face, hair, clothing and lower body. Depth and light direction are estimates from a single image. Complex occlusion can introduce errors.
- **RAW workflow** with support for selected cameras. Original-file export preserves the source and metadata without applying edits. Linear DNG is converted from an 8-bit working image and cannot restore sensor precision.
- **Performance** with GPU preference for segmentation and selected tone processing. Depth inference uses WebAssembly. The CPU handles most lighting calculations. Speed depends on drivers, resolution and light count.

### Build and feedback

Run the build command below from the source repository root on Windows x64. The script fetches and verifies the WebView2 SDK, assembles model resources, builds the desktop executable and checks startup. Output goes to `dist`.

For **Issues**, include your Windows version, GPU, driver, image format, dimensions and steps to reproduce. Use shareable samples and remove private photos and location metadata from public reports.

## PowerShell

**校验下载文件 · Verify the downloaded ZIP**

```powershell
Get-FileHash .\LightEditor-0.0.1-demo-win-x64.zip -Algorithm SHA256
```

**从源码构建 · Build from source**

```powershell
.\build.ps1 -Smoke
```

## 许可与致谢 · Licensing and credits

第三方组件保留各自许可，详见 [THIRD_PARTY.md](THIRD_PARTY.md)。项目原创代码暂未指定开源许可证。

Third-party components retain their respective licenses. See [THIRD_PARTY.md](THIRD_PARTY.md). No open-source license has been selected for the original code.
