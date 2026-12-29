# 沿约束图构造曲线，再将微分通过约束导数分解
`imp.lagrange-multiplier` · 推出 · strong 边 · 根 `../`

`thm.regular-value` 正则值原像定理 + `thm.chain-rule-multi` 多元链式法则 + `thm.fermat` Fermat 引理 + `thm.rank-nullity` 秩-零化度定理 + `def.gradient` 梯度 + `prop.det-invertible` 行列式非零与可逆性 → `thm.lagrange-multiplier` Lagrange 乘子法

对任意 $z\in\mathbb R^m$，由满射性取 $v$ 满足 $Dg(a)v=z$，定义 $\ell(z)=Df(a)v$。任意两个原像之差在核中，故定义良好；线性组合的原像可相应线性组合，故 $\ell$ 线性。写成 $\ell(z)=\sum_i\lambda_i z_i$，便有 $Df(a)=\sum_i\lambda_i Dg_i(a)$。由梯度的内积表示得结论。由于 $Dg(a)$ 满射，满足 $Df(a)=\ell\circ Dg(a)$ 的泛函唯一，故乘子也唯一。
