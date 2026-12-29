# 矩阵的子矩阵与子式　`def.matrix-minor`
矩阵的子矩阵与子式
layer 10 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.matrix-minor)　·　[节点索引](../index.md)

特例 · [主子式](./def.principal-minor.md)

设 $K$ 是含幺交换环，$A\in M_{m\times n}(K)$。取行指标集 $I\subseteq\{1,\ldots,m\}$、列指标集 $J\subseteq\{1,\ldots,n\}$，均非空，按各指标递增顺序保留相应的行和列，所得矩阵记作 $A[I,J]$，称为**子矩阵**。若 $|I|=|J|=k$，则 $\det A[I,J]$ 称为 $A$ 的一个 **$k$ 阶子式**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.matrix-minor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.matrix-minor.3.md)

refs: R. P. Stanley, Smith normal form in combinatorics, arXiv:1602.00166v2, §2.3, p. 3, before Theorem 2.4, https://arxiv.org/pdf/1602.00166#page=3（交换环上的子式及其最大公因子）

> 说明见 `notes/def.matrix-minor.md`

引用：`def.matrix-minor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
