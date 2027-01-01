# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 + `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

**结论。** 令 $s = (h f_{\mu})\circ\mathrm{pr}$。由 $f_{\mu} - d h f_{\mu} = h\, d f_{\mu}$，
$$\|f - d s\| \le \|f - f_{\mu}\circ\mathrm{pr}\| + \|h\, d f_{\mu}\| \le \eta + \|d f\| + (n+2)\eta.$$
取 $\eta = \varepsilon/(n+3)$ 即可。这是 `def.k-bounded-exact` 的定义要求；未用 $M$ 完备性，故这里只断言有界零调。$\blacksquare$
