# 友矩阵　`def.companion-matrix`
友矩阵：循环模的标准矩阵
layer 10 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.companion-matrix)　·　[节点索引](../index.md)

相关性质与结果 · [友矩阵的循环向量与两个多项式](./prop.companion-cyclic.md)

设 $d(x)=x^m+\sum_{j=0}^{m-1}a_jx^j$ 是域 $K$ 上次数 $m\ge1$ 的首一多项式。其**友矩阵** $C_d$ 按以下各列定义：
$$C_de_i=e_{i+1}\quad(1\le i<m),\qquad C_de_m=-\sum_{j=0}^{m-1}a_je_{j+1},$$
其中 $e_i$ 是 $K^m$ 的标准基向量。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.companion-matrix.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.companion-matrix.3.md)

refs: MATH 6140, University of Colorado Boulder, Spring 2025, PID2, Rational canonical form；Hoffman and Kunze, Linear Algebra, 2nd ed., §§7.1–7.2

## 说明
当 $m=1$ 时只有最后一列，即 $C_d=[-a_0]$。当 $d=x^2+1$ 时，$C_d=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$。

引用：`def.companion-matrix`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
