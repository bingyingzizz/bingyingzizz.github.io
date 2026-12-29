# 把任意提升平均为不动提升
`imp.group-average-acyclic` · 推出 · strong 边 · 根 `../`

`prop.invariants-evaluation` 不变量函子的表示 + `def.group-cohomology` 群上同调 + `prop.group-average-projection` 群平均投影（Reynolds 算子） → `prop.group-average-acyclic` 平均法消去高次群上同调

由 `prop.invariants-evaluation`，取不变量保持核，因为核中的不动元恰是原模中映到零的不动元。给定满射 $M\to N$ 与 $y\in N^G$，选原像 $x$。由 `prop.group-average-projection`，平均 $|G|^{-1}\sum_{g\in G}gx$ 不变，因为左乘置换求和指标，且其像仍是 $y$。因此取不变量也保持满射。对内射消解取不变量后在正次仍正合，按定义高次群上同调为零。
