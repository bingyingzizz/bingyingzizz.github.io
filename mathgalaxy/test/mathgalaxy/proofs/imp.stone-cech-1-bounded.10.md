# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 + `prop.stone-locally-constant-dense` Stone 空间上局部常值映射的稠密性 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

于 $S_{n+1} \to S_{n+1,\lambda}$ 的像。记 $f_{\mu}$ 为 $f_{\lambda}$ 在层 $\mu$ 的拉回，则层 $\mu$ 上的 $\|d f_{\mu}\|$ 等于 $S_{n+1}$ 上拉回后的 $\|d(f_{\mu}\circ\mathrm{pr})\|$，后者不超过 $\|d f\| + (n+2)\eta$。

> 续见 proofs/imp.stone-cech-1-bounded.11.md
