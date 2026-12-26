---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

I am a researcher at Alibaba Tongyi Lab. Prior to that, I obtained my Ph.D. degree from **[Shanghai Jiao Tong University](https://www.sjtu.edu.cn)** and **[Monash University](https://www.monash.edu)** in 2026, 
working with [Prof. Weiyao Lin](https://weiyaolin.github.io), [Prof. Jianfei Cai](https://jianfei-cai.github.io) and [Prof. Mehrtash Harandi](https://sites.google.com/site/mehrtashharandi/).
Before that, I graduated from **[Dalian University of Technology](https://www.dlut.edu.cn)** as an undergraduate student in 2021 (top 5%).
My research interests include image/video generation, world models, NeRF/3DGS, image/video compression.
I am also happy to share my good friend Qianyi Wu's fantastic works [here](https://qianyiwu.github.io).

If you are interested in my work, please contact me via *<yhchendut@gmail.com>*.

<style>
.logo-row {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  align-items: center;
  gap: clamp(10px, 3vw, 28px);
  margin: 30px 0;
}

.logo-row > a {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  text-decoration: none;
  border: 0;
}

.logo-row img {
  display: block;
  width: 100%;
  height: clamp(55px, 10vw, 110px);
  object-fit: contain;
}

.logo-row .tongyi-logo {
  height: clamp(38px, 7vw, 76px);
}

.logo-row .tongyi-label {
  margin-top: 8px;
  color: #222;
  font-size: clamp(10px, 1.6vw, 17px);
  white-space: nowrap;
}

.logo-row > a:nth-child(1) img {
  transform: scale(0.75);
}

.logo-row > a:nth-child(2) img {
  transform: scale(1.2);
}
.logo-row > a:nth-child(5) img {
  transform: scale(1.02);
}
.logo-row > a:nth-child(6) img {
  transform: scale(0.93);
}
.paper-box[id] { scroll-margin-top: 5rem; }
.paper-box-text { min-width: 0; overflow-wrap: anywhere; }
.paper-box-image > div { width: 100%; max-width: 400px; }
.paper-box-image .badge { position: static; display: table; margin: 0 0 .45rem; }
.paper-box-image a { display: block; border: 0; }
.paper-box .paper-box-image img { display: block; width: 100%; height: auto; }
@media (max-width: 600px) {
  .logo-row { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
</style>

<div class="logo-row">
  <a href="https://tongyi.aliyun.com/" aria-label="通义实验室">
    <img src="images/logo/tongyi.png" alt="通义实验室">
  </a>
  <a href="https://www.nvidia.com/" aria-label="NVIDIA">
    <img src="images/logo/nvidia.svg" alt="NVIDIA">
  </a>
  <a href="https://www.bytedance.com/" aria-label="ByteDance">
    <img src="images/logo/bytedance.svg" alt="ByteDance">
  </a>
  <a href="https://www.monash.edu/" aria-label="Monash">
    <img src="images/logo/monash.png" alt="Monash">
  </a>
  <a href="https://www.sjtu.edu.cn/" aria-label="上海交通大学">
    <img src="images/logo/sjtu.png" alt="上海交通大学">
  </a>
  <a href="https://www.dlut.edu.cn/" aria-label="大连理工大学">
    <img src="images/logo/dlut.png" alt="大连理工大学">
  </a>
</div>

# 🎯 Research Interests
- Current Interest: **Image & Video Generation, World Model**
- **3D Scene Reconstruction/Volume Rendering**: Neural Radiance Field (NeRF), 3D Gaussian Splatting (3DGS), _et al._ 
- **Compression Techniques**: 3D Representation Compression, Image/Video Compression, _et al._


# 🔥 News
- *2027*: &nbsp;🎉🎉 1 ICLR, 1 AAAI Oral are accepted!
- *2026*: &nbsp;🎉🎉 1 AAAI Oral, 1 NeurIPS are accepted!
- *2025*: &nbsp;🔥🔥 I will join NVIDIA Research in Santa Clara, CA, as a Research Intern in May 2025! See you there!
- *2025*: &nbsp;✈️✈️ I will attend ICLR conference in Singapore in April. Looking forward to seeing old/new friends! 
- *2025*: &nbsp;🎉🎉 1 ICLR, 1 TPAMI is accepted! 
- *2024*: &nbsp;✈️✈️ I will attend CVPR conference in Seattle in June. Looking forward to seeing old/new friends! 
- *2024*: &nbsp;🎉🎉 1 CVPR, 1 ACM TOMM, 1 ECCV, 1 NIPS are accepted! 


<h1 id="selected-projects">📝 Selected Projects (<a href="https://scholar.google.com/citations?user=05KWkUAAAAAJ&amp;hl=en">Google Scholar</a>)</h1>

## 🌍 Image & Video Generation, World Model

<div class='paper-box' id='indoormem'><div class='paper-box-image'><div><div class="badge">arXiv 2026</div><a href="images/paper_indoormem_teaser.jpg"><img src="images/paper_indoormem_teaser.jpg" alt="IndoorMem generated interior" width="640" height="369" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>IndoorMem: Floorplan as Spatial Scaffold for Consistent Indoor Video Worlds</strong>

<p style="margin: -1px 0;"><a href="https://riga2.github.io/">Jia Li</a>, <span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://wolfball.github.io/">Han Yan</a>, <a href="https://maxin-cn.github.io/">Xin Ma</a>, <a href="https://github.com/Aixile">Yanghua Jin</a>, <a href="https://jianfei-cai.github.io/">Jianfei Cai</a>, <a href="https://ttwong12.github.io/">Tien-Tsin Wong</a></p>

<em>arXiv preprint, 2026</em>

[**arXiv**](https://arxiv.org/abs/2611.35610) &middot; [**Project**](https://riga2.github.io/indoormem/) &middot; [**GitHub**](https://github.com/Riga2/IndoorMem)

- **IndoorMem uses a coarse floorplan to retrieve views of previously visited rooms and guide video generation in unseen areas.**

</div>
</div>

<div class='paper-box' id='i3dm'><div class='paper-box-image'><div><div class="badge">AAAI 2027, Oral</div><a href="images/paper_i3dm_teaser.png"><img src="images/paper_i3dm_teaser.webp" alt="I3DM overview" width="960" height="338" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>I3DM: Implicit 3D-aware Memory Retrieval and Injection for Consistent Video Scene Generation</strong>

<p style="margin: -1px 0;"><a href="https://riga2.github.io/" target="_blank">Jia Li</a>, <a href="https://wolfball.github.io/" target="_blank">Han Yan</a>, <span style="font-weight: bold;"><u>Yihang Chen</u></span>, Siqi Li, <a href="https://xbsong.github.io/" target="_blank">Xibin Song</a>, <a href="https://1fwang.github.io/" target="_blank">Yifu Wang</a>, <a href="https://jianfei-cai.github.io/" target="_blank">Jianfei Cai</a>, <a href="https://ttwong12.github.io/" target="_blank">Tien-Tsin Wong</a>, <a href="https://github.com/panji530" target="_blank">Pan Ji</a></p>

<em>The 41st Annual AAAI Conference on Artificial Intelligence (<b>AAAI</b>), <b><span style="color:#e74c3c">Oral Presentation</span></b>, 2027</em>

[**arXiv**](https://arxiv.org/abs/2603.23413) &middot; [**Project**](https://riga2.github.io/i3dm/) &middot; [**GitHub**](https://github.com/Riga2/I3DM)

- **I3DM enables consistent video scene generation through implicit 3D-aware memory retrieval and injection.**
- **It improves revisit consistency and camera control without explicit 3D reconstruction.**

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2026</div><a href="images/paper_Feedforward_teaser.png"><img src="images/paper_Feedforward_teaser.webp" alt="Heterogeneous camera view synthesis overview" width="960" height="538" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>Feedforward Novel View Synthesis for Heterogeneous Cameras</strong>

<p style="margin: -1px 0;">Meng Wei, <a href="https://chengzhag.github.io/" target="_blank">Cheng Zhang</a>, <a href="https://leeby68.github.io/" target="_blank">Boying Li</a>, <span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://personal.ntu.edu.sg/asjmzheng/" target="_blank">Jianmin Zheng</a>, <a href="https://research.monash.edu/en/persons/hamid-rezatofighi/" target="_blank">Hamid Rezatofighi</a>, <a href="https://jianfei-cai.github.io/" target="_blank">Jianfei Cai</a></p>
<em>Neural Information Processing Systems (<b>NeurIPS</b>), 2026</em>

[**arXiv**](https://arxiv.org/abs/2610.03522)

- **A unified feedforward novel view synthesis framework for heterogeneous cameras, including perspective, fisheye, and panoramic projections.**
- **Local raymaps and projection-aware 2D RoPE improve mixed-camera synthesis and enable zero-shot generalization to panoramic views.**

</div>
</div>

## 📦 3D Representation & Compression

<div class='paper-box' id='fecosplat'><div class='paper-box-image'><div><div class="badge">ICLR 2027</div><a href="images/paper_fecosplat_teaser.png"><img src="images/paper_fecosplat_teaser.webp" alt="FeCoSplat overview" width="960" height="340" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>FeCoSplat: Feedback-Guided Compression for Feed-Forward 3D Gaussian Splatting</strong>

<p style="margin: -1px 0;">Yuxuan Li, <span style="font-weight: bold;"><u>Yihang Chen</u></span>, Yufeng Zhang, <a href="https://jianfei-cai.github.io/" target="_blank">Jianfei Cai</a>, <a href="https://weiyaolin.github.io/" target="_blank">Weiyao Lin</a></p>

<em>International Conference on Learning Representations (<b>ICLR</b>), 2027</em>

[**arXiv**](https://arxiv.org/abs/2609.33330)
- **FeCoSplat compresses intermediate features of feed-forward 3DGS through a feedback-guided two-stage framework.**
- **It improves rate–distortion performance, especially at low bitrates, with only 3.45M parameters for receiver-side Gaussian reconstruction.**

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AAAI 2026, Oral</div><a href="images/paper_pcgs_teaser.png"><img src="images/paper_pcgs_teaser.webp" alt="PCGS overview" width="960" height="643" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>PCGS: Progressive Compression of 3D Gaussian Splatting</strong>

<p style="margin: -1px 0;"><span style="font-weight: bold;"><u>Yihang Chen</u></span>*, <a href="https://scholar.google.com/citations?user=fAIEYrEAAAAJ&hl=zh-CN&oi=ao" target="_blank">Mengyao Li</a>*, <a href="https://qianyiwu.github.io" target="_blank">Qianyi Wu</a>, <a href="https://weiyaolin.github.io" target="_blank">Weiyao Lin</a>, <a href="https://sites.google.com/site/mehrtashharandi/" target="_blank">Mehrtash Harandi</a>, <a href="https://jianfei-cai.github.io" target="_blank">Jianfei Cai</a></p>

<em>The 40th Annual AAAI Conference on Artificial Intelligence (<b>AAAI</b>), <b><span style="color:#e74c3c">Oral Presentation</span></b>, 2026</em>

[**arXiv**](https://arxiv.org/abs/2503.08511) &middot; [**Project**](https://yihangchen-ee.github.io/project_pcgs/) &middot; [**GitHub**](https://github.com/YihangChen-ee/PCGS)
- **PCGS provides a progressive compression solution for on-demand applications.** 
- **It enables reuse of existing bitstreams for enhanced fidelity when dynamic bandwidth or diversion storage occurs.** 
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">IEEE TPAMI 2025</div><a href="images/paper_hac++_teaser.png"><img src="images/paper_hac++_teaser.webp" alt="HAC++ overview" width="960" height="602" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>HAC++: Towards 100X Compression of 3D Gaussian Splatting</strong>

<p style="margin: -1px 0;"><span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://qianyiwu.github.io" target="_blank">Qianyi Wu</a>, <a href="https://weiyaolin.github.io" target="_blank">Weiyao Lin</a>, <a href="https://sites.google.com/site/mehrtashharandi/" target="_blank">Mehrtash Harandi</a>, <a href="https://jianfei-cai.github.io" target="_blank">Jianfei Cai</a></p>

<em>IEEE Transactions on Pattern Analysis and Machine Intelligence (<b>TPAMI</b>), 2025</em>

[**arXiv**](https://arxiv.org/abs/2501.12255) &middot; [**Project**](https://yihangchen-ee.github.io/project_hac++/) &middot; [**GitHub**](https://github.com/YihangChen-ee/HAC-plus)
- **HAC++ is an enhanced compression method over HAC!** 
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICLR 2025</div><a href="images/paper_fcgs_teaser.png"><img src="images/paper_fcgs_teaser.webp" alt="FCGS overview" width="960" height="585" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>Fast Feedforward 3D Gaussian Splatting Compression</strong>

<p style="margin: -1px 0;"><span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://qianyiwu.github.io" target="_blank">Qianyi Wu</a>, <a href="https://scholar.google.com/citations?user=fAIEYrEAAAAJ&hl=zh-CN&oi=ao" target="_blank">Mengyao Li</a>, <a href="https://weiyaolin.github.io" target="_blank">Weiyao Lin</a>, <a href="https://sites.google.com/site/mehrtashharandi/" target="_blank">Mehrtash Harandi</a>, <a href="https://jianfei-cai.github.io" target="_blank">Jianfei Cai</a></p>

<em>International Conference on Learning Representations (<b>ICLR</b>), 2025</em>

[**Paper**](https://proceedings.iclr.cc/paper_files/paper/2025/hash/ba404795c58d122a4b6fc2672d84d9f3-Abstract-Conference.html) &middot; [**arXiv**](https://arxiv.org/abs/2410.08017) &middot; [**Project**](https://yihangchen-ee.github.io/project_fcgs/) &middot; [**GitHub**](https://github.com/YihangChen-ee/FCGS)
- **Compress existing 3DGS rapidly in seconds without per-scene optimization!** 
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ECCV 2024</div><a href="images/paper_hac_teaser.png"><img src="images/paper_hac_teaser.webp" alt="HAC overview" width="960" height="579" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>HAC: Hash-grid Assisted Context for 3D Gaussian Splatting Compression</strong>

<p style="margin: -1px 0;"><span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://qianyiwu.github.io" target="_blank">Qianyi Wu</a>, <a href="https://weiyaolin.github.io" target="_blank">Weiyao Lin</a>, <a href="https://sites.google.com/site/mehrtashharandi/" target="_blank">Mehrtash Harandi</a>, <a href="https://jianfei-cai.github.io" target="_blank">Jianfei Cai</a></p>

<em>European Conference on Computer Vision (<b>ECCV</b>), 2024</em>

[**Paper**](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/01178.pdf) &middot; [**arXiv**](https://arxiv.org/abs/2403.14530) &middot; [**Project**](https://yihangchen-ee.github.io/project_hac/) &middot; [**GitHub**](https://github.com/YihangChen-ee/HAC)
- **Compress 3D Gaussian Splatting for 75X without fidelity drop!** 
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2024</div><a href="images/paper_cnc_teaser.png"><img src="images/paper_cnc_teaser.webp" alt="Instant-NGP compression overview" width="960" height="577" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>How Far Can We Compress Instant-NGP-Based NeRF?</strong>

<p style="margin: -1px 0;"><span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://qianyiwu.github.io" target="_blank">Qianyi Wu</a>, <a href="https://sites.google.com/site/mehrtashharandi/" target="_blank">Mehrtash Harandi</a>, <a href="https://jianfei-cai.github.io" target="_blank">Jianfei Cai</a></p>

<em>IEEE/CVF Conference on Computer Vision and Pattern Recognition (<b>CVPR</b>), 2024</em>

[**Paper**](https://openaccess.thecvf.com/content/CVPR2024/papers/Chen_How_Far_Can_We_Compress_Instant-NGP-Based_NeRF_CVPR_2024_paper.pdf) &middot; [**arXiv**](https://arxiv.org/abs/2406.04101) &middot; [**Project**](https://yihangchen-ee.github.io/project_cnc/) &middot; [**GitHub**](https://github.com/YihangChen-ee/CNC)
- **Significant compression ratio of 100X based on Instant-NGP!** 
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ACM TOMM 2024</div><a href="images/paper_shizhan_teaser.png"><img src="images/paper_shizhan_teaser.webp" alt="Joint visual and semantic compression overview" width="960" height="422" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>A Unified Framework for Jointly Compressing Visual and Semantic Data</strong>

<p style="margin: -1px 0;"><a href="https://scholar.google.com/citations?user=LtTzNK4AAAAJ&hl=zh-CN&oi=ao" target="_blank">Shizhan Liu</a>, <a href="https://weiyaolin.github.io" target="_blank">Weiyao Lin</a>, <span style="font-weight: bold;"><u>Yihang Chen</u></span>, Yufeng Zhang, <a href="https://scholar.google.com/citations?user=Xg8MhyAAAAAJ&hl=zh-CN&oi=ao" target="_blank">Wenrui Dai</a>, <a href="https://johnsee.net" target="_blank">John See</a>, <a href="https://scholar.google.com/citations?user=bB16iN4AAAAJ&hl=zh-CN&oi=ao" target="_blank">Hongkai Xiong</a></p>

<em>ACM Transactions on Multimedia Computing, Communications, and Applications (<b>ACM TOMM</b>), 2024</em>

[**Paper**](https://doi.org/10.1145/3654800)
</div>
</div>

## 🧭 Other Fields

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">NeurIPS 2024, Spotlight</div><a href="images/paper_mecd_teaser.png"><img src="images/paper_mecd_teaser.webp" alt="MECD overview" width="960" height="429" loading="lazy" decoding="async"></a></div></div>
<div class='paper-box-text' markdown="1">

<strong>MECD: Unlocking Multi-Event Causal Discovery in Video Reasoning</strong>

<p style="margin: -1px 0;"><a href="https://tychen-sjtu.github.io/" target="_blank">Tieyuan Chen*</a>, <a href="https://r00kie-liu.github.io" target="_blank">Huabin Liu*</a>, <a href="https://scholar.google.com/citations?hl=zh-CN&user=TTw8ZGcAAAAJ" target="_blank">Tianyao He</a>, <span style="font-weight: bold;"><u>Yihang Chen</u></span>, <a href="https://scholar.google.com/citations?hl=zh-CN&user=oOskImcAAAAJ" target="_blank">Chaofan Gan</a>, et. al</p>

<em>Neural Information Processing Systems (<b>NeurIPS</b>), <b><span style="color:#e74c3c">Spotlight</span></b>, 2024</em>

[**arXiv**](https://arxiv.org/abs/2409.17647) &middot; [**GitHub**](https://github.com/tychen-SJTU/MECD-Benchmark)
</div>
</div>


<h1 id="education">🎓 Education</h1>

- *2021.09 - 2026*, PhD (Joint), Information and Communication Engineering. Shanghai Jiao Tong University.
- *2021.09 - 2026*, PhD (Joint), Electrical and Computer Systems Engineering. Monash University.
- *2017.09 - 2021.06*, Undergraduate, Electronic Information Engineering (English Intensive). Dalian University of Technology.
