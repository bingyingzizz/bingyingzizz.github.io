# 无挠联络　`def.torsion-free-connection`
无挠联络
layer 29 · 定义 · 内蕴几何 · 微分几何
[在星图里打开](../#n=def.torsion-free-connection)　·　[节点索引](../index.md)

一般概念 · [仿射联络](./def.affine-connection.md)

设 $M$ 是光滑流形，$\nabla$ 是仿射联络。若对任意光滑向量场 $X,Y$ 都有
$$\nabla_XY-\nabla_YX=[X,Y],$$
称 $\nabla$ 为**无挠联络**。

## 为什么成立（入边，证明在 proofs/）
- [`def.lie-bracket`](../nodes/def.lie-bracket.md) Lie 括号：用到了定义 Lie 括号　[proofs/dep.tu-bracket-affine.md](../proofs/dep.tu-bracket-affine.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.torsion-free-connection.3.md)

refs: L. W. Tu, Differential Geometry: Connections, Curvature, and Characteristic Classes (GTM 275, 2017), §6.2, pp. 44–45; §6.3, Definition 6.4, p. 45.

- …另有入边，续页见 [第 2 页](./def.torsion-free-connection.2.md)

## 说明
这里只要求联络的挠率为零，不要求保度量。此处的挠率并非 Frenet 曲线挠率或代数中的挠元。

引用：`def.torsion-free-connection`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
