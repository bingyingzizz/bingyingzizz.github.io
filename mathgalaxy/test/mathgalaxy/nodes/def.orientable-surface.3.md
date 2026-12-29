# R³ 中的可定向曲面　`def.orientable-surface`　·　续页（第 3 页）
[在星图里打开](../#n=def.orientable-surface)　·　第 1 页 [nodes/def.orientable-surface.md](./def.orientable-surface.md)　·　上一页 [nodes/def.orientable-surface.2.md](./def.orientable-surface.2.md)

## 陈述（续）
若存在**连续**的单位法向量场 $n : S\to\mathbb{R}^{3}$（每点 $n(p)\perp T_{p}S$、$\lVert n(p)\rVert = 1$），称 $S$ **可定向**，$n$ 叫它的一个**定向**，$(S,n)$ 叫**定向曲面**。等价判据见 `prop.surface-orientation`。
**例**：球面、环面、任何 $C^2$ 函数的图 $z=f(x,y)$、任何**整体坐标卡**（到像的同胚，且满足上述 $C^2$ 坐标卡条件）的像，都可定向 —— 但「单张参数化」不够：去掉边界的 Möbius 带的标准参数式 $r_{u} \times r_{v} \ne 0$ 仍然给出不可定向的像（$r(u+2\pi, -v) = r(u,v)$ 把反向识别回去了）。**Möbius 带**不可定向 —— 沿带子走一圈，法向会翻过来。

> 续见 [nodes/def.orientable-surface.4.md](./def.orientable-surface.4.md)
