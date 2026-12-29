# 正交矩阵　`def.orthogonal-matrix`
实正交矩阵
layer 22 · 定义 · 内积空间与正交性 · 抽象代数
[在星图里打开](../#n=def.orthogonal-matrix)　·　[节点索引](../index.md)

一般概念 · [酉矩阵](./def.unitary-matrix.md)

实方阵 $Q$ 满足 $Q^{\mathsf T}Q=I$ 时称为**正交矩阵**。

## 它能推出什么 / 谁在用它
- 被 [`thm.svd`](../nodes/thm.svd.md) 奇异值分解 用

- …另有出边，续页见 [第 3 页](./def.orthogonal-matrix.3.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.orthogonal-matrix.2.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., §7D, unitary matrices and equivalent criteria (PDF p. 277; real-field specialization), https://linear.axler.net/LADR4e.pdf#page=277

## 说明
把实方阵视为复方阵时，共轭转置就是普通转置，即 $Q^{\dagger}=Q^{\mathsf T}$，故实正交矩阵是具有实系数的酉矩阵。它的列以及逆矩阵的刻画见 `prop.unitary-matrix-criteria`。

引用：`def.orthogonal-matrix`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
