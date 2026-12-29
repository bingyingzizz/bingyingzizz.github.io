# 行秩 = 列秩　`thm.rank-row-col`
行秩等于列秩，都等于矩阵的秩
layer 29 · 定理 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=thm.rank-row-col)　·　[节点索引](../index.md)

设 $K$ 为域， $A \in M_{m \times n}(K)$。把 $A$ 的 $m$ 个行向量看成 $K^{n}$ 中的向量，其张成的子空间的维数叫**行秩**；同理定义**列秩**（$A$ 的 $n$ 个列向量在 $K^{m}$ 中张成的维数）。则

行秩 $=$ 列秩 $= \operatorname{rank} A$，即

$$\operatorname{rank}_{\text{row}} A = \operatorname{rank}_{\text{col}} A = \operatorname{rank} A$$

其中 $\operatorname{rank} A$ 是线性映射 $x \mapsto Ax$ 的秩。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.rank-row-col.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.rank-row-col.4.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 3.57, 3.133, pp. 78, 114

## 说明
行向量在 $K^n$ 中，列向量在 $K^m$ 中。相等的是这两组向量各自张成的空间的维数。

引用：`thm.rank-row-col`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
