# 去心圆盘上的原函数判据
`imp.residue-primitive` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.laurent` Laurent 展开定理 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.residue-laurent-coefficient` 留数与 Laurent 展开的负一次项 + `def.contour-integral` 复围道积分 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `prop.holomorphic-primitive-criterion` 复原函数存在判据 + `def.winding-number` 绕数 + `prop.winding-integral` 绕数的积分表示 → `prop.residue-primitive` 去心圆盘上的原函数判据

 `prop.holomorphic-primitive-criterion` 的必要性，$\oint_\gamma g(z)\,\mathrm dz=0$。按 `def.winding-number` 的积分定义，
$$\oint_\gamma f(z)\,\mathrm dz=2\pi i\, c\, n(\gamma,a).$$
若 $c=0$，全部闭路积分为零；反之取以 $a$ 为中心、半径小于 $R$ 的正向小圆，其绕数为 $1$（见 

> 续见 proofs/imp.residue-primitive.8.md
