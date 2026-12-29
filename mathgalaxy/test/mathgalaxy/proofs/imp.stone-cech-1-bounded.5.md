# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

**有限层。** 有限集的满射有截面（逐个像点从非空纤维中选一点） $\sigma$。令 $(h f)(y_{0}, \ldots, y_{n-1}) = f(\sigma(x), y_{0}, \ldots, y_{n-1})$，$x$ 是公共像。零次时取 $(hf)(x)=f(\sigma(x))$，负一次时取 $h=0$。展开 $hd$，删去首项给出原函数，其余各项与 $dh$ 的对应项符号相反；负一次时由截面性质即得 $hd=1$。因此 $d h + h d = \mathrm{id}$，且 $\|h f\| \le \|f\|$。

> 续见 proofs/imp.stone-cech-1-bounded.6.md
