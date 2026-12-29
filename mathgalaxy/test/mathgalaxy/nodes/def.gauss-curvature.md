# Gauss 曲率　`def.gauss-curvature`
Gauss 曲率的内蕴定义
layer 30 · 定义 · 内蕴几何 · 微分几何
[在星图里打开](../#n=def.gauss-curvature)　·　[节点索引](../index.md)

一般概念 · [截面曲率](./def.sectional-curvature.md)

设曲面度量至少为 $C^2$。曲面 $S$ 在点 $p$ 的**高斯曲率**由曲率张量定义为

$$K(p) = \frac{\langle R(\partial_{1},\partial_{2})\partial_{2},\partial_{1}\rangle}{\det(g_{ij})} = \frac{R_{1221}}{g_{11}g_{22}-g_{12}^{2}},$$

（$1,2$ 是局部坐标指标）。在单位正交标架 $e_{1},e_{2}$ 下它退化为

$$K = \langle R(e_{1},e_{2})e_{2},e_{1}\rangle .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.gauss-curvature.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.gauss-curvature.3.md)

refs: Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes, Corollary 5.7, Theorem 8.1

> 说明见 `notes/def.gauss-curvature.md`

引用：`def.gauss-curvature`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
