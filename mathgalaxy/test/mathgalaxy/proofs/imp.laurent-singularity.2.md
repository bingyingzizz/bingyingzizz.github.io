# Laurent 主部判别孤立奇点
`imp.laurent-singularity` · 推出 · strong 边 · 根 `../`

`thm.laurent` Laurent 展开定理 + `thm.riemann-removable` Riemann 可去奇点定理 + `prop.zero-isolated` 零点的孤立性与阶 + `thm.taylor-complex` 全纯函数的 Taylor 展开 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `prop.laurent-singularity` Laurent 主部判别孤立奇点

若 $|f|\to\infty$，则缩小圆盘可使 $f$ 无零点。此时 $1/f$ 在去心圆盘内全纯（差商为 $f$ 的差商除以两点函数值之积再取负），且趋于零，由可去奇点定理延拓到中心，取值为零。由零点分解，$1/f=(z-a)^m h$，其中 $m\ge1$ 且 $h(a)\ne0$。由复可微蕴含连续，$h$ 在中心附近无零点，同理 $\psi=1/h$ 在此全纯。展开 $\psi$ 即得最低次项 $\psi(a)(z-a)^{-m}$。反过来，若最低次为 $-m<0$，则 $(z-a)^m f$ 在去心圆盘上等于一个收敛幂级数，其和在整个圆盘内全纯，中心值为 $c_{-m}\ne0$。由

> 续见 proofs/imp.laurent-singularity.3.md
