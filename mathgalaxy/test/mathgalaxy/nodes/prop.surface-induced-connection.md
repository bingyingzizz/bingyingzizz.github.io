# 曲面的切向投影联络　`prop.surface-induced-connection`
欧氏导数的切向投影给出曲面的 Levi-Civita 联络
layer 30 · 命题 · 内蕴几何 · 微分几何
[在星图里打开](../#n=prop.surface-induced-connection)　·　[节点索引](../index.md)

设 $S\subset\mathbb R^3$ 是光滑嵌入曲面，配以欧氏内积诱导的度量。对光滑切向量场 $X,Y$，把 $Y$ 看作 $\mathbb R^3$ 值函数。则
$$\nabla_XY=(\mathrm dY(X))^\top$$
是 $S$ 上唯一无挠且保度量的仿射联络，即其 Levi-Civita 联络，其中 $\top$ 表示到切平面的正交投影。对局部光滑适配正交标架 $(e_1,e_2,e_3)$，有
$$\nabla_Xe_j=\sum_{i=1}^2\omega^i_{\ j}(X)e_i,\qquad j=1,2.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.surface-induced-connection.2.md)

refs: S. Gudmundsson, An Introduction to Riemannian Geometry, v1.235, Ch. 6, Theorem 6.14（子流形的诱导联络）

引用：`prop.surface-induced-connection`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
