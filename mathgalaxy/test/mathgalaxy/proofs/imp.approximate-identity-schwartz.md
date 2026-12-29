# 实部与虚部分别估计，再按距离分开估计卷积
`imp.approximate-identity-schwartz` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.convolution-well-defined` 卷积良定 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `thm.gaussian-kernels-good` Gauss 核是好核 + `thm.mvt` Lagrange 中值定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近

设 $M=\sup|f|$，$L=\sup|f'|$（有限，`lem.schwartz-integrable-bounded`）。

**复值的一致连续。** 记 $f=u+iv$，$u,v$ 实值，$|u'|,|v'|\le|f'|\le L$。对实值函数用 `thm.mvt`：$|u(x)-u(y)|\le L|x-y|$，$|v(x)-v(y)|\le L|x-y|$，故 $|f(x)-f(y)|\le|u(x)-u(y)|+|v(x)-v(y)|\le2L|x-y|$。因此对任意 $\varepsilon>0$，取 $\eta=\varepsilon/(2L+1)$：$|x-y|<\eta\implies|f(x)-f(y)|<\varepsilon$ 对一切 $x,y$。

> 续见 proofs/imp.approximate-identity-schwartz.2.md
