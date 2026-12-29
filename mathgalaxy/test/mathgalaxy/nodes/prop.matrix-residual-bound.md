# 线性方程组的相对误差界　`prop.matrix-residual-bound`
线性方程组的相对误差界
layer 31 · 命题 · 矩阵分解与最小二乘 · 抽象代数
[在星图里打开](../#n=prop.matrix-residual-bound)　·　[节点索引](../index.md)

设 $A$ 为可逆的实或复方阵，$Ax=b\ne0$。固定向量范数，矩阵采用相应的从属范数，记矩阵条件数为 $\kappa(A)$。对近似解 $y$，记精确残差 $r=b-Ay$。则
$$\frac{\|x-y\|}{\|x\|}\le\kappa(A)\frac{\|r\|}{\|b\|}.$$
若计算所得的残差 $\widehat r$ 满足 $\|\widehat r-r\|\le\eta$，则右侧可换成 $\kappa(A)(\|\widehat r\|+\eta)/\|b\|$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.matrix-residual-bound.2.md)

refs: Horn–Johnson, Matrix Analysis, 2nd ed., §5.8, (5.8.3), p. 382（条件数定义）；T. A. Driscoll and R. J. Braun, Fundamentals of Numerical Computation, §2.8, (2.8.11)（精确残差界。计入残差计算误差时另用三角不等式）

> 说明见 `notes/prop.matrix-residual-bound.md`

引用：`prop.matrix-residual-bound`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
