# 固定精度下各尾坏集的交包含于未收敛到指定极限的点集，用上连续性取 $n_k$
`imp.egorov` · 推出 · strong 边 · 根 `../`

`def.ae-convergence` 几乎处处收敛 + `def.almost-uniform-convergence` 近一致收敛 + `prop.measure-basic` 测度的基本性质 + `prop.measurable-closure` 可测函数的封闭性 → `thm.egorov` Егоров 定理

**④ 选 $n_k$ 并相并。** 给定 $\varepsilon>0$，对每个 $k$ 取 $n_k$ 使 $\mu(E_{n_k}(k))<\varepsilon2^{-k}$，令 $E=\bigcup_kE_{n_k}(k)$，$\mu(E)<\varepsilon$。

**⑤ 一致收敛。** 若 $x\notin E$，则对每个 $k$ 有 $x\notin E_{n_k}(k)$，即 $n\ge n_k\implies|f_n(x)-f(x)|<k^{-1}$，$n_k$ 与 $x$ 无关。所以 $f_n\rightrightarrows f$ 于 $E^c$。$\blacksquare$
