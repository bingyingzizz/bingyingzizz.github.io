# 实部与虚部分别估计，再按距离分开估计卷积
`imp.approximate-identity-schwartz` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.convolution-well-defined` 卷积良定 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `thm.gaussian-kernels-good` Gauss 核是好核 + `thm.mvt` Lagrange 中值定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近

**估计。** 给 $\varepsilon>0$，取上面的 $\eta$，使 $|t|<\eta\implies|f(x-t)-f(x)|<\varepsilon$ 对一切 $x$。由积分的绝对值不等式与 $K_\delta>0$：
$$|(f*K_\delta)(x)-f(x)|\le\int K_\delta(t)|f(x-t)-f(x)|dt\le\varepsilon\int_{|t|<\eta}K_\delta+2M\int_{|t|\ge\eta}K_\delta\le\varepsilon+2M\int_{|t|\ge\eta}K_\delta(t)\,\mathrm{d}t$$
（质量为 1）。由 `thm.gaussian-kernels-good`(3)，当 

> 续见 proofs/imp.approximate-identity-schwartz.4.md
