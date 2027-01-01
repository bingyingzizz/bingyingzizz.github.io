# 去心圆盘上的原函数判据
`imp.residue-primitive` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.laurent` Laurent 展开定理 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.residue-laurent-coefficient` 留数与 Laurent 展开的负一次项 + `def.contour-integral` 复围道积分 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `prop.holomorphic-primitive-criterion` 复原函数存在判据 + `def.winding-number` 绕数 + `prop.winding-integral` 绕数的积分表示 → `prop.residue-primitive` 去心圆盘上的原函数判据

在任意小的非零 $w$ 处收敛，除以 $u^2$ 得 $\sum_{k\ge2}c_{-k}u^{k-2}$ 在任意大的 $|u|$ 处收敛。由收敛半径定理，后者的半径为无穷大。由幂级数逐项积分的半径不变性，式中两部分的形式原函数分别在上述范围内收敛，可用复幂级数的逐项求导定理。后一

> 续见 proofs/imp.residue-primitive.5.md
