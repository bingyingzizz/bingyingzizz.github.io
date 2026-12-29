# 主子式　`def.principal-minor`
主子式与顺序主子式
layer 11 · 定义 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=def.principal-minor)　·　[节点索引](../index.md)

一般概念 · [矩阵的子矩阵与子式](./def.matrix-minor.md)

设 $K$ 是含幺交换环，$A$ 是 $K$ 上的 $n$ 阶矩阵。对非空指标集 $J\subseteq\{1,\ldots,n\}$，保留编号在 $J$ 中的行和列，次序不变，得到**主子矩阵** $A[J,J]$。它的行列式 $\det A[J,J]$ 称为 $A$ 的**主子式**。

取 $J=\{1,\ldots,k\}$，得到左上角的 $k$ 阶块，其行列式称为 $k$ 阶**顺序主子式**，$1\le k\le n$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.principal-minor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.principal-minor.3.md)

refs: R. A. Horn & C. R. Johnson, Matrix Analysis, 2nd ed., §0.7.1, p. 17（主子矩阵、主子式、顺序主子式与空主子式；原书取域，此处的定义同样适用于含幺交换环）

> 说明见 `notes/def.principal-minor.md`

引用：`def.principal-minor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
