# 实部与虚部分别估计，再按距离分开估计卷积
`imp.approximate-identity-schwartz` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.convolution-well-defined` 卷积良定 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `thm.gaussian-kernels-good` Gauss 核是好核 + `thm.mvt` Lagrange 中值定理 + `prop.integral-abs-ineq` 积分绝对值不等式 → `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近

$\delta\downarrow0$ 时最后一项 $\to0$，且此估计与 $x$ 无关。故 $\limsup_{\delta\downarrow0}\sup_x|f*K_\delta-f|\le\varepsilon$，$\varepsilon$ 任意。∎
