# 奇异值　`def.singular-value`
矩阵的奇异值
layer 23 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.singular-value)　·　[节点索引](../index.md)

设 $A\in M_{m\times n}(\mathbb K)$，$\mathbb K=\mathbb R$ 或 $\mathbb C$，记 $p=\min(m,n)$。半正定矩阵 $A^{\dagger}A$ 的 $n$ 个特征值按重数降序排成 $\lambda_1\ge\cdots\ge\lambda_n\ge0$。称
$$\sigma_i=\sqrt{\lambda_i}\qquad(1\le i\le p)$$
为 $A$ 的**奇异值**，其中大于零的各项称为**非零奇异值**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.singular-value.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.singular-value.4.md)

refs: R. A. Horn & C. R. Johnson, Matrix Analysis, 2nd ed., §2.6, Theorem 2.6.3 and following definition, pp. 150–151（矩形矩阵取 min(m,n) 项）；S. Axler, Linear Algebra Done Right, 4th ed., §7E, Def. 7.65, 7.68(b), pp. 271–272（算子版本列出定义域维数那么多项；正项及其重数与此处相同）

> 说明见 `notes/def.singular-value.md`

引用：`def.singular-value`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
