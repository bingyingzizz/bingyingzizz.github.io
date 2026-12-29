# 用开覆盖控制振幅和，用分割覆盖不连续点
`imp.riemann-lebesgue` · 推出 · strong 边 · 根 `../`

`thm.riemann-criterion` 可积的振幅判据 + `def.null-set` 零集 + `lem.lebesgue-number` Lebesgue 数引理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.riemann-lebesgue-criterion` 可积 ⟺ 不连续点零测

1. 取至多可数个开区间 $J_k$ 覆盖 $D$，使 $\sum_k|J_k|<\varepsilon$。对每个 $x\in[a,b]\setminus D_\varepsilon$，由振幅定义选一个相对开邻域 $U_x$，其上 $f$ 的振幅小于 $\varepsilon$。
2. 由 `cor.heine-borel`，$[a,b]$ 紧。这些 $U_x$ 与 $J_k\cap[a,b]$ 一起覆盖**整个闭区间**。由`lem.lebesgue-number`取这个覆盖的 Lebesgue 数，选择网长小于它的分割。每个闭小段都包含在某个覆盖成员中。
3. 包含在某个 $U_x$ 中的小段对振幅和的总贡献至多为 $\varepsilon(b-a)$。其余小段各含于某个 $J_k$，内点两两不交，总长至多为 

> 续见 proofs/imp.riemann-lebesgue.5.md
