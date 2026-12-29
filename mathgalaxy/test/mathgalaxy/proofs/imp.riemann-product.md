# Riemann 可积函数的乘积仍可积
`imp.riemann-product` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `prop.darboux-refinement` Darboux 和的夹逼与加细单调性 → `prop.riemann-product` Riemann 可积函数的乘积仍可积

取 $C\ge1$ 同时控制 $|f|,|g|$，则 $|fg|\le C^2$。在任意小区间 $I$ 内，加减 $f(x)g(y)$ 得
$|f(x)g(x)-f(y)g(y)|\le C(|g(x)-g(y)|+|f(x)-f(y)|).$
对 $x,y\in I$ 取上确界，得 $\omega_I(fg)\le C(\omega_I(f)+\omega_I(g))$。给定 $\varepsilon>0$，分别取分割使 $f,g$ 各自的上下和之差小于 $\varepsilon/(2C)$。取公共加细后，两差仍满足此界。把振幅不等式乘以段长再求和，得乘积的上下和之差小于 $\varepsilon$，由可积判据即得结论。
