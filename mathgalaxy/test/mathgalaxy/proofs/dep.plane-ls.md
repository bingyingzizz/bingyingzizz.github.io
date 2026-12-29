# 以两个坐标轴单位向量为列作最小二乘
`dep.plane-ls` · 推出 · strong 边 · 根 `../`

`thm.least-squares` 列满秩最小二乘 → `ex.plane-projection` 到坐标平面的投影

取 $A=(e_1\ e_2)\in M_{3\times2}(\mathbb R)$。它列满秩，列空间就是 $W$，且 $A^{\mathsf T}A=I_2$。由 `thm.least-squares`，对每个 $b=(b_1,b_2,b_3)^{\mathsf T}$，使 $\|Ax-b\|_2$ 最小的唯一向量是 $x_0=A^{\mathsf T}b=(b_1,b_2)^{\mathsf T}$，且拟合向量
$$Ax_0=AA^{\mathsf T}b=(b_1,b_2,0)^{\mathsf T}$$
是 $b$ 到 $W$ 的正交投影。这对每个 $b$ 成立，故投影矩阵为 $AA^{\mathsf T}=\operatorname{diag}(1,1,0)=P$。

> 以两个坐标轴单位向量为矩阵的两列，最小二乘拟合值恰为 $Pb$，残差垂直于列空间。
