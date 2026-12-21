## 条件扩散曲面与混合布光

默认开启“扩散曲面深度与法线辅助”。导入照片时，轻量条件扩散网络结合原图亮度、相对深度、法线和人物蒙版，按固定随机种子执行 8 步 DDIM 采样。仅生成相机可见区域的曲面，背面复用原纹理。蒙版修改后可重新生成曲面。关闭辅助输入或缺少有效几何信息时，回退到上一版曲面拟合。开关在下一次导入时生效。

“Transformer 光照介入强度”默认 35%。0% 使用传统曲面入射计算，100% 使用 Transformer 方向预测。灯具距离衰减、材质反射和色调映射保持独立。调光不调用扩散采样。运行 `python build_browser.py` 生成 `dist/LightEditor-Offline.html`。

# Light Editor 光照修改器

**DarkEdge**　·　Browser Edition　·　[简体中文](#zh)　/　[English](#en)

[0.0.2 旧版 / Previous release](https://github.com/xyfzlh/LightEditor/releases/tag/v0.0.2)

## DarkEdge · Web

当前网页版本：**GPU-7**。渲染支持 WebGPU；浏览器或显卡不支持时会回退到 CPU。首次导入按需下载模型，原片在浏览器本地处理。旧版 ZIP 保留，不会随网页自动更新。

Current web build: **GPU-7**, with WebGPU rendering and a CPU fallback. Models are fetched as needed; originals stay in the browser. The older ZIP is unchanged.

[手机与桌面网页版 / Open the web editor](https://xyfzlh.github.io/LightEditor/)

在“调整”中选择人物边缘和曲面受光选项，随后导入照片。首次导入会下载分析模型。暗部轮廓和曲面均为估计，可用贴边画笔手动修正。

Choose edge refinement and directional shading before importing a photo. The first import downloads the analysis models. [Geometry credits](DARKEDGE-CREDITS.txt)

<a id="zh"></a>

## 简体中文

光照修改器是一款在桌面浏览器中本地运行的人像布光工具。你可以在三维布光台上移动灯具，让柔光箱照亮面部，或在人物身后放一盏条形灯，观察发丝和衣物边缘的变化。

### 作者寄语

您好！我是一名喜欢摄影和画画的学生，借助 ChatGPT-6.3 Astra 构建了这个项目。在此之前，我没有编写过程序、做过软件项目、开发过应用或发布过开源应用，也没有专业级人像摄影的经验。

我的能力和经验有限。如果您遇到应用无法运行、布光效果不理想、性能不佳或数据损坏等问题，发现可能涉及侵权的内容，或有任何改进建议，欢迎在本仓库的 **Issues** 中告诉我。

衷心希望这个项目能帮到您。祝您使用愉快！

### 下载与运行

1. [下载浏览器版 ZIP](https://github.com/xyfzlh/LightEditor/releases/download/v0.0.2-studio-contact/LightEditor-0.0.2-Studio-Contact.zip)，解压后用桌面版 Edge 或 Chrome 打开 `LightEditor-0.0.2-Studio-Contact.html`。
2. 模型已内置，照片在本机处理，无需启动 EXE 或服务器。请保留原片。
3. 默认简体中文。点击名称旁的语言图标可切换繁體中文、English 或日本語。

### 第一次布光

1. 导入一张人像照片，等待人物分割和方向光照分析完成。
2. 默认第一盏灯亮度为 **0%**。将亮度调到约 **50%**，选择「柔光箱」，把照射目标设为「人物面部」。
3. 拖动灯具改变位置，拖动空白处旋转视角。减小「光线硬度」可让阴影边缘更柔和。
4. 如果背景也被照亮，勾选「仅照亮人物」。头发或衣物边界识别有误时，可用「局部蒙版画笔」修正。
5. 点击「查看原图」对比效果，再选择「导出」。默认输出原分辨率、质量 100% 的 JPG。

### 功能与限制

- **多灯布光**　八种灯罩配置，支持色温、RGB、光束范围、硬度及背景投影。
- **人物与材质**　分别调整面部、头发、衣物和下半身受光。单张照片的光源方向是估计值，复杂遮挡可能导致误差。
- **RAW 工作流**　支持部分相机 RAW 文件。导出「原始文件」会保留原始数据和元数据，不写入布光效果。线性 DNG 由 8 位工作图转换，不能恢复传感器原始精度。
- **性能**　人物分割优先使用 GPU。显卡驱动、照片尺寸和灯具数量都会影响速度。

### 构建与反馈

源码用户可在仓库根目录运行 `python build_browser.py`（Python 3）。旧版桌面构建文件仅供参考。

请在 **Issues** 提供系统版本、显卡与驱动、照片格式、尺寸和复现步骤。公开反馈请使用可分享的样片，避免上传私人照片和含定位信息的原片。

<a id="en"></a>

## English

Light Editor is a local portrait relighting tool for desktop browsers. Move a softbox toward a face or place a strip light behind the subject to see how the light catches hair and fabric edges.

### A note from the creator

Hello! I’m a student who loves photography and drawing. I built Light Editor with the help of ChatGPT-6.3 Astra. Before starting this project, I had never written code, worked on a software project, developed an app, or published an open-source application. I also had no experience with professional portrait photography.

I’m still learning. If the app won’t run, the lighting results fall short, you encounter performance issues or data corruption, or you notice a potential infringement of someone’s rights, please let me know by opening an issue in this repository’s **Issues** tab. I’d love to hear your suggestions for improvement, too.

I sincerely hope this project helps you. Enjoy using Light Editor!

### Download and run

1. [Download the browser ZIP](https://github.com/xyfzlh/LightEditor/releases/download/v0.0.2-studio-contact/LightEditor-0.0.2-Studio-Contact.zip). Extract it and open `LightEditor-0.0.2-Studio-Contact.html` in desktop Edge or Chrome.
2. Models are bundled. Processing runs locally without an EXE or server. Keep your originals.
3. Use the language icon next to the title to switch from Simplified Chinese to English, Traditional Chinese or Japanese.

### Your first lighting setup

1. Import a portrait and wait for subject segmentation and directional lighting analysis.
2. The first light starts at **0% power**. Raise it to about **50%**, choose **Softbox** and aim at **Face**.
3. Drag the light to move it. Drag empty space to orbit the view. Reduce **Hardness** for softer shadow edges.
4. Enable **Subject only** to protect the background. Use **Local mask brush** to correct hair or clothing boundaries.
5. Select **Original** to compare, then **Export**. The default is a full-resolution JPG at 100% quality.

### Features and limitations

- **Multiple lights** with eight modifier configurations, color temperature, RGB, beam spread, hardness and cast shadows.
- **Subject and materials** with individual controls for face, hair, clothing and lower body. Light directions are estimates from a single image. Complex occlusion can introduce errors.
- **RAW workflow** with support for selected cameras. Original-file export preserves the source and metadata without applying edits. Linear DNG is converted from an 8-bit working image and cannot restore sensor precision.
- **Performance** with GPU preference for segmentation. The CPU handles most lighting calculations. Speed depends on drivers, resolution and light count.

### Build and feedback

Run `python build_browser.py` with Python 3 in the repository root to assemble the page. Desktop build files are retained for reference.

For **Issues**, include your Windows version, GPU, driver, image format, dimensions and steps to reproduce. Use shareable samples and remove private photos and location metadata from public reports.

## PowerShell

**校验下载文件 · Verify the downloaded ZIP**

```powershell
Get-FileHash .\LightEditor-0.0.2-Studio-Contact.zip -Algorithm SHA256
```

**从源码构建 · Build from source**

```powershell
python build_browser.py
```

## 许可与致谢 · Licensing and credits

第三方组件保留各自许可，详见 [THIRD_PARTY.md](THIRD_PARTY.md)。项目原创代码暂未指定开源许可证。

Third-party components retain their respective licenses. See [THIRD_PARTY.md](THIRD_PARTY.md). No open-source license has been selected for the original code.
