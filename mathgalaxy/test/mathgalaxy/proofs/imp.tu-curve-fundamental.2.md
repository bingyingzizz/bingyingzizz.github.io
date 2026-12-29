# 解标架方程并积分单位切向量，再用刚体运动不变性比较两解
`imp.tu-curve-fundamental` · 推出 · strong 边 · 根 `../`

`thm.frenet-serret` Frenet–Serret 公式 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `thm.ivt` 介值定理 + `prop.cross-product-laws` 叉积的运算律 + `prop.frenet-rigid-motion` 曲率与挠率的刚体运动不变性 → `thm.curve-fundamental-theorem` 曲线基本定理

**解始终是正向标准正交标架。** 由 $A^\top=-A$，
$$(X^\top X)'=X^\top(A^\top+A)X=0.$$
由 `cor.constant-iff-zero-derivative`，$X^\top X=X_0^\top X_0=I_3$，故 $X^{-1}=X^\top$，三行也标准正交。行列式只取 $\pm1$，由 `thm.ivt` 及初值知恒为一。记三行为 $T,N,B$，由 `prop.cross-product-laws` 得 $B=T\times N$。

> 续见 proofs/imp.tu-curve-fundamental.3.md
