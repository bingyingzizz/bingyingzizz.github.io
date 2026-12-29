# 解标架方程并积分单位切向量，再用刚体运动不变性比较两解
`imp.tu-curve-fundamental` · 推出 · strong 边 · 根 `../`

`thm.frenet-serret` Frenet–Serret 公式 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.integrable-examples` 哪些函数可积 + `thm.ftc-riemann-part1` 变上限积分的导数 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 + `thm.ivt` 介值定理 + `prop.cross-product-laws` 叉积的运算律 + `prop.frenet-rigid-motion` 曲率与挠率的刚体运动不变性 → `thm.curve-fundamental-theorem` 曲线基本定理

固定 $s_0\in I$、初始位置 $p$ 和正向标准正交标架 $X_0$，将向量写成行。取 `thm.frenet-serret` 中的反对称系数矩阵 $A$，它连续。由 `lem.linear-ode-system`，方程 $X'=AX$ 在整个 $I$ 上有满足 $X(s_0)=X_0$ 的唯一 $C^1$ 解。

> 续见 proofs/imp.tu-curve-fundamental.2.md
