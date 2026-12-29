# 解标架方程并积分单位切向量，再用刚体运动不变性比较两解
`imp.tu-curve-fundamental` · 推出 · strong 边 · 根 `../`

`thm.frenet-serret` Frenet–Serret 公式 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `thm.ivt` 介值定理 + `prop.cross-product-laws` 叉积的运算律 + `prop.frenet-rigid-motion` 曲率与挠率的刚体运动不变性 → `thm.curve-fundamental-theorem` 曲线基本定理

**相差刚体运动。** 设两条曲线 $\gamma_1,\gamma_2$ 在 $s_0$ 处的标架为 $X_0,Y_0$。把第一个标架的三个向量依次送到第二个标架的线性变换唯一，记为 $R$。它把标准正交基送到标准正交基且保向，故 $R$ 是行列式为一的正交矩阵。令 $F(x)=R(x-\gamma_1(s_0))+\gamma_2(s_0)$。由 `prop.frenet-rigid-motion`，$F\circ\gamma_1$ 的曲率、挠率不变，它在 $s_0$ 

> 续见 proofs/imp.tu-curve-fundamental.7.md
