# 行空间　`def.row-space`
行空间：矩阵各行张成的子空间
layer 12 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.row-space)　·　[节点索引](../index.md)

相关性质与结果 · [阶梯形的非零行给出行空间的基](./prop.echelon-row-basis.md)

设 $K$ 为域， $A \in M_{m \times n}(K)$，其 $m$ 个行向量为 $a_1, \ldots, a_m \in K^{n}$。它们张成的子空间

$\operatorname{Row}(A) := \operatorname{span}\{a_1, \ldots, a_m\} \subseteq K^{n}$

称为 $A$ 的**行空间**，其维数称为**行秩**。等价地，$\operatorname{Row}(A) = \operatorname{Col}(A^{\mathsf T})$，即 $A^{\mathsf T}$ 的列空间。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.row-space.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.row-space.3.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §0.2.7, p. 8（域上的列空间与行空间）；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §2.5, p. 56（行空间与行秩）

> 说明见 `notes/def.row-space.md`

引用：`def.row-space`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
