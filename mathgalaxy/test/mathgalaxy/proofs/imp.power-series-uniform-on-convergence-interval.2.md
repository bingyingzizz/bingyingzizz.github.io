# 端点处用 Abel 型估计
`imp.power-series-uniform-on-convergence-interval` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.uniform-abel-dirichlet` 一致收敛的 Abel 判别法 + `def.power-series` 幂级数 + `def.uniform-convergence` 一致收敛 → `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛

若某一侧端点就是 $x_0$，相应的子区间退化，略去即可。$a<x_0$ 时在 $[a,x_0]$ 上用 $a$ 代替 $b$ 得同样结论。$[a,b]$ 包含于这些闭区间（以及单点 $\{x_0\}$）的并，按 `def.uniform-convergence`，给定同一个误差上界，取各区间所需起始指标的最大值即可。 ∎
