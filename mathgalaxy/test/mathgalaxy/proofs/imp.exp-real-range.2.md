# 利用指数的正性、单调性和介值定理
`imp.exp-real-range` · 推出 · strong 边 · 根 `../`

`def.exp-function` 指数函数 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `thm.ivt` 介值定理 → `prop.exp-real-range` 实指数函数的单调性与值域

给定 $y>0$，取 $T>\max\{y,1/y\}$。由级数的非负项估计，$\exp T\ge1+T$，故
$$\exp(-T)=1/\exp T\le 1/(1+T)<y<1+T\le\exp T.$$
在 $[-T,T]$ 上应用 `thm.ivt`，存在 $t$ 满足 $\exp t=y$。这就证明了满射性。令 $T\to+\infty$，由 $\exp T\ge1+T$ 和 $0<\exp(-T)\le1/(1+T)$ 也得到两个极限。
