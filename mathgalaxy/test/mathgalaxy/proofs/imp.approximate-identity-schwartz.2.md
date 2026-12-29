# 实部与虚部分别估计，再按距离分开估计卷积
`imp.approximate-identity-schwartz` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.convolution-well-defined` 卷积良定 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `thm.gaussian-kernels-good` Gauss 核是好核 + `thm.mvt` Lagrange 中值定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近

**差的表示。** $K_\delta\in\mathcal S$（`prop.gaussian-schwartz`），由 `prop.convolution-well-defined`(2)，$(f*K_\delta)(x)=\int K_\delta(t)f(x-t)\,\mathrm{d}t$。由 `thm.gaussian-kernels-good`(1)，$f(x)=\int K_\delta(t)f(x)\,\mathrm{d}t$。两个积分都有限，利用积分的线性性得到
$$(f*K_\delta)(x)-f(x)=\int_{\mathbb R}K_\delta(t)\bigl(f(x-t)-f(x)\bigr)dt .$$

> 续见 proofs/imp.approximate-identity-schwartz.3.md
