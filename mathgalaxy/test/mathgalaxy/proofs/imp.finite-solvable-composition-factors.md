# 在每一级取子群和商群
`imp.finite-solvable-composition-factors` · 推出 · strong 边 · 根 `../`

`thm.finite-group-subnormal-refinement` 次正规列可加细为合成列 + `thm.solvable-quotients` 可解群的子群、商群与扩张 + `prop.simple-solvable` 可解单群恰为素数阶循环群 + `def.composition-series` 合成列 + `def.solvable-group` 可解群 → `prop.finite-solvable-composition-factors` 有限可解群的合成因子

由有限群的合成列存在性，至少有一条合成列。若 $G$ 可解，对任意合成列及每个 $i$，由可解群的子群与商群封闭性，$G_i$ 可解，因而 $G_i/G_{i-1}$ 也可解。合成因子都是单群，由可解单群判据，它们都是素数阶循环群。

反之，只要有一条合成列满足这个条件，每一级的商就都交换。这正给出可解群定义所要求的次正规列。
