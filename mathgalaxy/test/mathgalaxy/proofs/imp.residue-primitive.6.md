# 去心圆盘上的原函数判据
`imp.residue-primitive` · 推出 · strong 边 · 根 `../`

`thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.laurent` Laurent 展开定理 + `thm.complex-power-series-derivative` 复幂级数的逐项求导 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 + `thm.convergence-radius` 收敛半径 + `prop.residue-laurent-coefficient` 留数与 Laurent 展开的负一次项 + `def.contour-integral` 复围道积分 + `prop.complex-differentiable-continuous` 复可微蕴含连续 + `prop.holomorphic-primitive-criterion` 复原函数存在判据 + `def.winding-number` 绕数 + `prop.winding-integral` 绕数的积分表示 → `prop.residue-primitive` 去心圆盘上的原函数判据

**与一般原函数判据的精确对应。** 令 $c=c_{-1}=\operatorname{Res}(f,a)$，$g(z)=f(z)-c/(z-a)$。$g$ 的 Laurent 系数除 $-1$ 次项被消去外与 $f$ 相同；上面的逐项积分构造不变，给出 $g$ 在整个去心圆盘内的单值全纯原函数。因此沿其中任意分段 $C^1$ 闭曲线 $\gamma$，由

> 续见 proofs/imp.residue-primitive.7.md
