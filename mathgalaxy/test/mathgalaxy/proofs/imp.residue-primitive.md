# 去心圆盘上的原函数判据
`imp.residue-primitive` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.laurent` Laurent 展开定理 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.residue-laurent-coefficient` 留数与 Laurent 展开的负一次项 + `def.contour-integral` 复围道积分 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `prop.holomorphic-primitive-criterion` 复原函数存在判据 + `def.winding-number` 绕数 + `prop.winding-integral` 绕数的积分表示 → `prop.residue-primitive` 去心圆盘上的原函数判据

设 $f=F'$。在以 $a$ 为中心的正向小圆上取通常的参数化 $\gamma$。把 $F\circ\gamma$ 的差商写成 $F$ 在两个圆周点间的差商与 $\gamma$ 的差商之积，得到 $(F\circ\gamma)'(t)=f(\gamma(t))\gamma'(t)$。由复可微蕴含连续和小圆参数化的光滑性，右端连续。对实部和虚部分

> 续见 proofs/imp.residue-primitive.2.md
