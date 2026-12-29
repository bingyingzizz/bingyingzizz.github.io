# 闭子空间的正交投影　`thm.projection-subspace`
正交投影与正交分解：$H = E \oplus E^\perp$
layer 26 · 定理 · Hilbert 空间 · 泛函分析
[在星图里打开](../#n=thm.projection-subspace)　·　[节点索引](../index.md)

一般结论 · [凸闭集的最近点](./thm.projection-convex.md)

设 $H$ 是 Hilbert 空间，$E \subseteq H$ 是**闭**子空间。则

1. $y = P_E(x) \iff y \in E$ 且 $x - y \in E^\perp$；
2. $P_E$ 线性，且 $\|P_E\| \le 1$（$E \ne 0$ 时为 $1$）；
3. 正交分解 $H = E \oplus E^\perp$，且 $\|x\|^2 = \|x - P_E x\|^2 + \|P_E x\|^2$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.projection-subspace.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.projection-subspace.4.md)

refs: H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations, Cor. 5.4（实空间）及 Prop. 11.26（复空间的变分刻画）

> 说明见 `notes/thm.projection-subspace.md`

引用：`thm.projection-subspace`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
