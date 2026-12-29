# Liouville 公式　`thm.liouville-formula`
测地曲率的 Liouville 公式
layer 34 · 定理 · 内蕴几何 · 微分几何
[在星图里打开](../#n=thm.liouville-formula)　·　[节点索引](../index.md)

设 $S$ 是定向光滑黎曼曲面，$(u,v)$ 为正向正交坐标，黎曼度量为 $E\,\mathrm du^2+G\,\mathrm dv^2$。设 $\gamma$ 是按弧长 $s$ 参数化的 $C^2$ 曲线，$\theta$ 是从 $\partial_u$ 正向到 $\dot\gamma$ 的有向角。则有符号测地曲率为
$$k_g=\frac{\mathrm d\theta}{\mathrm ds}-\frac{(\ln E)_v}{2\sqrt G}\cos\theta+\frac{(\ln G)_u}{2\sqrt E}\sin\theta.$$
因此令右端为零即得单位速测地线的判据。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.liouville-formula.2.md)

refs: Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes, Proposition 17.2；do Carmo, Differential Geometry of Curves and Surfaces, Chapter 4

> 说明见 `notes/thm.liouville-formula.md`

引用：`thm.liouville-formula`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
