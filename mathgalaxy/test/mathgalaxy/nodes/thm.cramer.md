# Cramer 法则　`thm.cramer`
定理（Cramer）：用行列式解方程组
layer 22 · 定理 · 矩阵与行列式 · 抽象代数
[在星图里打开](../#n=thm.cramer)　·　[节点索引](../index.md)

设 $K$ 为域，$A \in M_n(K)$ 且 $\det A \ne 0$，$b \in K^{n}$。则方程组 $Ax = b$ 有唯一解，且

$$x_j = \frac{\det A_j}{\det A}, \qquad j = 1, \ldots, n$$

其中 $A_j$ 是把 $A$ 的第 $j$ 列换成 $b$ 得到的矩阵。

## 为什么成立（入边，证明在 proofs/）
- [`prop.adjugate-identity`](../nodes/prop.adjugate-identity.md) 古典伴随矩阵恒等式 + [`prop.det-laplace`](../nodes/prop.det-laplace.md) Laplace 展开：按换入右端项的那一列展开　[proofs/imp.cramer.md](../proofs/imp.cramer.md)

refs: D. Margalit and J. Rabinoff, Interactive Linear Algebra, §4.2.2, pp. 219–221（实矩阵的 Cramer 法则）；K. Hoffman and R. Kunze, Linear Algebra, 2nd ed., §5.4, pp. 161–162（Cramer 法则）

- …另有入边，续页见 [第 2 页](./thm.cramer.2.md)

## 说明
分母与右端项无关。固定系数矩阵，换入不同的右端列就可读出对应的解。

引用：`thm.cramer`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
