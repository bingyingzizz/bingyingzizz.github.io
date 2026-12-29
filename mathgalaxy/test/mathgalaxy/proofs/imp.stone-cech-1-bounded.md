# 有限层有范数不增的收缩同伦，一般情形用有限层逼近
`imp.stone-cech-1-bounded` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.stone-space` Stone 空间 + `thm.stone-profinite` Stone ⟺ 投射有限 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `def.k-bounded-exact` K-有界正合 + `prop.continuous-functions-normed` 连续函数空间的范数 + `prop.chaus-limits` 紧 Hausdorff 空间的小极限 + `prop.compact-fip` 紧性的有限交判据 → `lem.stone-cech-1-bounded` Stone 满射的 Čech 复形 1-有界零调

记 $p : S_{0} \to S$，$S_{n}$ 为 $S_{0}$ 在 $S$ 上的 $(n{+}1)$ 重纤维积，$S_{-1} = S$；$C^{n} = C(S_{n}, M)$ 配上确界半范数，$C^{-2} = 0$；$d$ 为面拉回的交错和。由 `prop.chaus-limits`，各有限纤维积是紧 Hausdorff 空间，作为 Stone 空间有限积的闭子空间仍为 Stone 空间。由 `prop.continuous-functions-normed`，各项确界半范数有定义（空集取零）；交错面恒等式给出 $d^2=0$，

> 续见 proofs/imp.stone-cech-1-bounded.2.md
