# 逐点验证后取上确界
`imp.continuous-functions-normed` · 推出 · strong 边 · 根 `../`

`def.banach-ab-group` Banach 阿贝尔群 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 → `prop.continuous-functions-normed` 连续函数空间的范数

若 $S$ 是 Stone 空间，对 $f\in C(S,M)$ 和 $\varepsilon>0$，用 $f^{-1}(B(m,\varepsilon/2))$ 随 $m\in M$ 变化得到开覆盖。由 `prop.stone-clopen-refinement` 取有限两两不交的闭开加细，在每片上选取一个对应的球心作为函数 $g$ 的值。这样 $g$ 到离散群连续，且 $\lVert f-g\rVert_\infty\le\varepsilon/2$，故得稠密性。
