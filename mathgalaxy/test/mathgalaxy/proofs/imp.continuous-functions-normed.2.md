# 逐点验证后取上确界
`imp.continuous-functions-normed` · 推出 · strong 边 · 根 `../`

`def.banach-ab-group` Banach 阿贝尔群 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 → `prop.continuous-functions-normed` 连续函数空间的范数

设 $M$ 是 Banach 阿贝尔群，$(f_j)$ 是一致范数下的 Cauchy 列。由 `def.banach-ab-group` 的完备性逐点取极限 $f(x)=\lim_j f_j(x)$。给定 $\varepsilon>0$，取 $N$ 使得 $j,k\ge N$ 时 $\lVert f_j-f_k\rVert_\infty<\varepsilon/3$。逐点令 $k$ 趋于无穷，便有 $\lVert f_j(x)-f(x)\rVert\le\varepsilon/3$，对所有 $x$ 同时成立。固定一个 $j\ge N$，在任一点附近用 $f_j$ 的连续性把它与该点函数值的距离控制在 $\varepsilon/3$ 以内，再加上两端的逼近误差，即得 $f$ 连续。因此一致极限仍属于此群。

> 续见 proofs/imp.continuous-functions-normed.3.md
