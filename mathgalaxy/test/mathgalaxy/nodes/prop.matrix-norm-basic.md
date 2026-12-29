# 矩阵范数的次乘性　`prop.matrix-norm-basic`
矩阵范数的次乘性
layer 30 · 命题 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=prop.matrix-norm-basic)　·　[节点索引](../index.md)

所属主题 · [从属矩阵范数](./def.matrix-norm.md)

从属矩阵范数和 Frobenius 范数都满足范数公理。对尺寸相容的矩阵 $A,B$，从属范数在中间空间选用同一向量范数时满足次乘性 $\|AB\|\le\|A\|\|B\|$，且 $\|Ax\|\le\|A\|\|x\|$。Frobenius 范数也满足次乘性 $\|AB\|_F\le\|A\|_F\|B\|_F$。

## 它能推出什么 / 谁在用它
- ⇒ [`lem.flat-matrix-system`](../nodes/lem.flat-matrix-system.md) 平坦矩阵方程的整体解

- …另有出边，续页见 [第 4 页](./prop.matrix-norm-basic.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.matrix-norm-basic.2.md)

refs: L. N. Trefethen and D. Bau, Numerical Linear Algebra, Lecture 3, pp. 22–23, (3.14)–(3.18) and the estimate following (3.18)（从属范数与 Frobenius 范数的次乘性）

引用：`prop.matrix-norm-basic`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
