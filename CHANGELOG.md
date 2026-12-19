## Volume · 实验版 / Experimental

人物优先 → 人物厚度（默认 85%，0% 恢复原效果）。侧面和背面为估算的灰色代理几何。厚度影响表面朝向和遮光。

Subject thickness controls proxy geometry, normals and occlusion. Set it to 0% to revert. Hidden geometry is approximate. [Credits](VOLUME-CREDITS.txt)

## 0.0.3 Virtual CMOS

新增虚拟 CMOS 高光保护、12 位线性 DNG 导出和原光拆解编辑。光源为估计值，DNG 不等同于相机原始文件。

Adds virtual sensor highlight protection, 12-bit linear DNG export and editing of estimated light sources. DNG output is rendered RGB, not camera RAW.

## 0.0.2 Studio Contact

改善浅色手套与床单接触时的主体分割，减少背景误选。打开「局部蒙版画笔」，选择「主体边缘」并启用「贴边画笔」即可修正细节。低对比度下仍可能漏选指尖或保留少量背景。

Improved subject masks where light gloves meet similar fabrics. Select the subject edge in the mask brush panel and enable the edge-aware brush for touch-ups. Fingertips or background patches may still need manual correction.

## 0.0.2 Studio

在「人像布光方案」选择「展馆三灯」，再到「光影与发丝」调整「实拍材质响应」。默认 80%，设为 0 可关闭新增校正。灯位和功率为近似值。小型网络估计局部高光分布，训练照片不随包分发。

Select Convention three-light under Portrait lighting, then adjust Material response under Contrast and hair. Default 80%, set to 0 to disable the new correction. Light placement and power are approximate. A small network estimates local highlights. Training photos are excluded.

[0.0.2 旧版 / Previous release](https://github.com/xyfzlh/LightEditor/releases/tag/v0.0.2)

## 0.0.2 Browser Edition

- 分离表面阴影与投射阴影，改进手部边缘、服装分类和材质高光。新增撤回按钮和 Ctrl+Z。
- Separate form and cast shadows, refine hand edges, clothing classification and material highlights, and add Undo with Ctrl+Z.

[Download ZIP](https://github.com/xyfzlh/LightEditor/releases/download/v0.0.2/LightEditor-0.0.2.zip)

## 0.0.1 demo · Browser Edition

[下载 / Download](https://github.com/xyfzlh/LightEditor/releases/download/v0.0.1-demo-browser/LightEditor001_Multi.zip)

解压后使用桌面版 Edge 或 Chrome 打开 `LightEditor001_Multi.html`。四种界面语言，内置人物分割与深度模型。首次使用请提高第一盏灯的亮度。

Extract the ZIP and open `LightEditor001_Multi.html` in desktop Edge or Chrome. Four interface languages and bundled segmentation and depth models. Raise the first light’s power to start.

## Desktop archive · 桌面版历史记录

## 光照修改器 0.0.1 demo

Windows x64 便携测试版。下载 win-x64.zip，完整解压并运行 LightEditor.exe。需要 WebView2 Runtime 和 .NET Framework 4.8。显卡兼容性问题可尝试 SafeMode.cmd。

包含四语言界面、多灯布光、RAW 导入、GPU 优先的人物分割与色调输出。程序未签名。请保留原片。
