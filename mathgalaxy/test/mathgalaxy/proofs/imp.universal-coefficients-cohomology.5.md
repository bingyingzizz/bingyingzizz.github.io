# 限制到闭链并用自由消解识别 Ext 核
`imp.universal-coefficients-cohomology` · 推出 · strong 边 · 根 `../`

`def.cochain-complex` 上链复形 + `def.cohomology` 同调 + `def.pid` 主理想整环 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.ext-balanced` 扩展群的双边算法 + `ax.choice` 选择公理 + `def.resolution` 消解 → `thm.universal-coefficients-cohomology` 上同调万有系数定理

不自然分裂的例子：取 $R=\mathbb Z,A=\mathbb F_2$，复形只有 $C_1=\mathbb Z^2,C_0=\mathbb Z$ 非零，$d_1(x,y)=2y$。此时 $H_1(C)=\mathbb Z$（第一坐标），$H_0(C)=\mathbb Z/2$，一次上同调为 $\mathbb F_2^2$；限制映射取第一坐标。剪切 $(x,y)\mapsto(x+y,y)$ 与零次恒等组成链自同构，在原复形同调上恒等，而在一次上同调上作用为 $(a,b)\mapsto(a,a+b)$。任何自然截面须把 $1$ 送到固定点 $(1,b)$，不可能。
