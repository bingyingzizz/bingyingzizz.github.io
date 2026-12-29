# Laurent 主部判别孤立奇点
`imp.laurent-singularity` · 推出 · strong 边 · 根 `../`

`thm.laurent` Laurent 展开定理 + `thm.riemann-removable` Riemann 可去奇点定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `prop.laurent-singularity` Laurent 主部判别孤立奇点

可去时 $f$ 在中心附近有界，由可去奇点定理补为全纯函数，其 Taylor 展开由 Laurent 系数唯一性知没有负幂。反过来，若主部为零，余下的幂级数在整个圆盘收敛，由复幂级数的逐项求导定理，其和在圆盘内全纯，且在去心圆盘上等于原函数。

> 续见 proofs/imp.laurent-singularity.2.md
