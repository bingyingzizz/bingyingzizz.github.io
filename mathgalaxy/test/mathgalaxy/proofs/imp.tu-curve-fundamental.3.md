# 解标架方程并积分单位切向量，再用刚体运动不变性比较两解
`imp.tu-curve-fundamental` · 推出 · strong 边 · 根 `../`

`thm.frenet-serret` Frenet–Serret 公式 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `thm.ivt` 介值定理 + `prop.cross-product-laws` 叉积的运算律 + `prop.frenet-rigid-motion` 曲率与挠率的刚体运动不变性 → `thm.curve-fundamental-theorem` 曲线基本定理

**重建曲线。** $T$ 连续，由 `prop.integrable-examples` 可逐分量积分。令
$$\gamma(s)=p+\int_{s_0}^sT(t)\,\mathrm dt.$$
由 `thm.ftc-riemann-part1`，$\gamma'=T$，端点处用单侧差商。于是 $\gamma''=\kappa N$。因 $\kappa>0$，$N$ 确为主法向，第三行 $B'=-\tau N$ 给出指定挠率。若 $\kappa\in C^1$，由 $N\in C^1$ 得 $\gamma''\in C^1$。反之若 $\gamma\in C^3$，则 $\gamma''$ 非零，

> 续见 proofs/imp.tu-curve-fundamental.4.md
