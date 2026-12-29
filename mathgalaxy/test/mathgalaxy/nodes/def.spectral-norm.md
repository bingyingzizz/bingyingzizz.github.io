# 谱范数　`def.spectral-norm`
矩阵的谱范数
layer 25 · 定义 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=def.spectral-norm)　·　[节点索引](../index.md)

一般概念 · [从属矩阵范数](./def.matrix-norm.md)

设 $A$ 是 $m\times n$ 实矩阵或复矩阵，$m,n\ge 1$。当定义域和值域都取欧氏范数时，从属矩阵范数称为 $A$ 的**谱范数**，记作
$$\|A\|_2=\sup_{\|x\|_2=1}\|Ax\|_2.$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.spectral-norm.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.spectral-norm.3.md)

refs: L. N. Trefethen and D. Bau, Numerical Linear Algebra, Lecture 3, pp. 20–23（矩形矩阵的从属范数与 Frobenius 范数）

## 说明
这里向量的 $2$-范数是各坐标的模平方之和的平方根。最大奇异值公式见 `prop.matrix-norm-singular-values`。方阵的谱半径与谱范数的关系见 `prop.normal-spectral-norm`。

引用：`def.spectral-norm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
