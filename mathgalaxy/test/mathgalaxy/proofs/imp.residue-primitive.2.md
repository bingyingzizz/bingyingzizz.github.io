# 去心圆盘上的原函数判据
`imp.residue-primitive` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.laurent` Laurent 展开定理 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.residue-laurent-coefficient` 留数与 Laurent 展开的负一次项 + `def.contour-integral` 复围道积分 + `prop.complex-differentiable-continuous` 复可微蕴含连续 → `prop.residue-primitive` 去心圆盘上的原函数判据

反之，若留数为零，由 `prop.residue-laurent-coefficient` 得 Laurent 系数 $c_{-1}=0$。令
$$F(z)=\sum_{n\ge0}\frac{c_n(z-a)^{n+1}}{n+1}-\sum_{k\ge2}\frac{c_{-k}}{k-1}\left(\frac1{z-a}\right)^{k-1}.$$
令 $w=z-a$，$u=1/w$。由 Laurent 展开定理，正幂部分（含常数项）在 $|w|<R$ 内收敛。负幂部分在任意小的非零 $w$ 处收敛，除以 $u^2$ 得 $\sum_{k\ge2}c_{-k}u^{k-2}$ 在任意大的 $|u|$ 处收敛。由收敛半径定理，后者

> 续见 proofs/imp.residue-primitive.3.md
