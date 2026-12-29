# 环域上的 Cauchy 积分公式 + 两个几何级数 $\implies$ Laurent 展开
`imp.laurent` · 推出 · strong 边 · 根 `../`

`thm.cauchy-integral-formula` Cauchy 积分公式 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.geometric-series` 几何级数 + `prop.contour-sum-estimate` 围道积分的分割和与长度估计 → `thm.laurent` Laurent 展开定理

公比的模为 $\rho_1/|z-a|<1$，故仍可逐项积分。代入后把 $\dfrac{1}{(z - a)^{n+1}}$ 提到积分外面、把 $n + 1$ 改写成 $-m$（$m \le -1$），就得到负幂次项，其系数同样是一个沿内圆的积分。

**系数与 $\rho$ 无关。** 环域 $\{\rho_1 < |\zeta - a| < \rho_2\}$ 上被积函数 $\dfrac{f(\zeta)}{(\zeta - a)^{n+1}}$ 全纯，两个同心圆周上的积分相等（Cauchy–Goursat 的环域版）。

所以 $c_n$ 只依赖 $n$，可以任取 $\rho \in (r, R)$。

> 续见 proofs/imp.laurent.4.md
