# 列空间　`def.column-space`
列空间：矩阵各列张成的子空间（线性映射的像）
layer 13 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.column-space)　·　[节点索引](../index.md)

一般概念 · [线性映射的像](./def.image-vs.md)

设 $K$ 为域， $A \in M_{m \times n}(K)$，列向量为 $c_1, \ldots, c_n \in K^{m}$。它们张成的子空间

$\operatorname{Col}(A) := \operatorname{span}\{c_1, \ldots, c_n\} = \{\, A x : x \in K^{n} \,\} \subseteq K^{m}$

称为 $A$ 的**列空间**，即线性映射 $T_A : K^{n} \to K^{m}$、$T_A(x) = Ax$ 的**像**。其维数称为**列秩**，等于 $\operatorname{rank} A$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.column-space.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.column-space.4.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §0.2.7, p. 8（域上的列空间与行空间）；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §3.1, proof of Theorem 3, p. 72（列空间与列秩）

> 说明见 `notes/def.column-space.md`

引用：`def.column-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
