# 局部有限加细、半空间上的鼓包与按原指标归并
`imp.mf-smooth-partition-unity` · 推出 · strong 边 · 根 `../`

`thm.urysohn-metrization` Урысон 度量化定理 + `prop.metrizable-normal` 可度量化空间的性质 + `def.partition-of-unity` 单位分解 + `lem.shrink` 收缩引理 + `prop.locally-finite-closure` 局部有限族的闭包公式 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-basic-operations` 紧性的基本操作 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.smooth-partition-unity` 光滑单位分解

把每点的坐标域缩小到某个 $U_\alpha$ 内，按上法取开邻域 $W$，使 $\overline W$ 紧并含于这个坐标域。取这些 $W$ 所成覆盖的局部有限开加细 $(V_i)_{i\in I}$。对每个 $i$ 选一个含 $V_i$ 的 $W$，于是 $\overline{V_i}$ 紧，且包含于某个坐标域 $Z_i\subseteq U_{a(i)}$。局部有限蕴含点有限，由收缩引理得同指标开覆盖 

> 续见 proofs/imp.mf-smooth-partition-unity.8.md
