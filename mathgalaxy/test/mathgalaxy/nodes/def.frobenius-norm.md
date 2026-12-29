# Frobenius 范数　`def.frobenius-norm`
矩阵的 Frobenius 范数
layer 23 · 定义 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=def.frobenius-norm)　·　[节点索引](../index.md)

一般概念 · [诱导范数与距离](./def.induced-norm.md)

设 $A=(a_{ij})$ 是 $m\times n$ 实矩阵或复矩阵，$m,n\ge 1$。将全部矩阵元排成一个向量，所得欧氏范数称为 $A$ 的 **Frobenius 范数**，记作
$$\|A\|_F=\left(\sum_{i=1}^{m}\sum_{j=1}^{n}|a_{ij}|^2\right)^{1/2}.$$

## 为什么成立（入边，证明在 proofs/）
- [`def.matrix`](../nodes/def.matrix.md) 矩阵：用到了定义 矩阵　[proofs/dep.frobenius-norm-entries.md](../proofs/dep.frobenius-norm-entries.md)

- …另有入边，续页见 [第 2 页](./def.frobenius-norm.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.frobenius-norm.3.md)

refs: L. N. Trefethen and D. Bau, Numerical Linear Algebra, Lecture 3, pp. 20–23（矩形矩阵的从属范数与 Frobenius 范数）

> 说明见 `notes/def.frobenius-norm.md`

引用：`def.frobenius-norm`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
