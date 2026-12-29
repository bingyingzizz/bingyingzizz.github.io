# 用全群的轨道计数，再用子群的不动点求同余
`imp.sylow` · 推出 · strong 边 · 根 `../`

`prop.sylow-containment` Sylow 子群的包含性与共轭性 + `prop.normalizer-maximal` 正规化子的最大性 + `thm.orbit-stabilizer` 轨道–稳定子定理 + `thm.lagrange` Lagrange 定理 + `lem.p-group-fixed-count` 有限 p 群作用的不动点同余 → `thm.sylow` Sylow 定理

$n_p=[G:N_G(P)]$。由 Lagrange 定理，
$$m=[G:P]=[G:N_G(P)]\,[N_G(P):P],$$
故 $n_p\mid m$。由正规化子

> 续见 proofs/imp.sylow.5.md
