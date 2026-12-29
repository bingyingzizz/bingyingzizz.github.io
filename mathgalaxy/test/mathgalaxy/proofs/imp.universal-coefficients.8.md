# 两条张量后的正合列比较核与像
`imp.universal-coefficients` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `def.tor` 挠积 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `ax.choice` 选择公理 + `prop.tensor-right-exact` 张量函子右正合 + `prop.tor-welldefined` 挠积的良定义性 + `prop.tensor-preserves-direct-sums` 张量积保持直和 → `thm.universal-coefficients` 万有系数定理

**不能自然选取截面。** 取 $R=\mathbb Z$、$A=\mathbb F_2$，复形只有 $C_1=\mathbb Z^2$、$C_0=\mathbb Z$ 非零，微分为 $(x,y)\mapsto2y$。剪切 $(x,y)\mapsto(x+y,y)$ 与零次的恒等组成链自同构，在原复形的两个同调群上都是恒等。张量后微分为零，次数一的短正合列是第一坐标含入、第二坐标投影。若截面自然，$1$ 的像 $(a,1)$ 应被剪切固定，但其像为 $(a+1,1)$，矛盾。
