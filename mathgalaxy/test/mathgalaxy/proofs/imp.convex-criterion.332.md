# 中值定理 $\implies$ 凸性的导数判据
`imp.convex-criterion` · 推出 · strong 边 · 根 `../`

`prop.convex-secant-slopes` 凸函数的割线斜率判据 + `thm.mvt` Lagrange 中值定理 + `prop.derivative-monotone` 导数符号 ⟹ 单调性 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.limit-order-preservation` 极限的保序性 + `def.derivative` 导数 + `def.function-limit-onesided` 单侧极限 + `def.higher-derivative` 高阶导数与 C^k → `thm.convex-criterion` 凸性的导数判据

∎

> **结论。**

设 $f:I\to\mathbb R$ 在非退化区间 $I$ 上可导。若端点属于 $I$，各阶导数均从区间内单侧理解。则 $f$ 是凸函数，当且仅当 $f'$ 在 $I$ 上非减；$f$ 严格凸，当且仅当 $f'$ 在 $I$ 上严格递增。

若 $f$ 二阶可导，则 $f$ 凸，当且仅当 $f''(x) \ge 0$ 对一切 $x \in I$ 成立。若 $f''(x)>0$ 对一切 $x\in I$ 成立，则 $f$ 严格凸。

凸性先化为割线斜率的比较，再用单侧极限和中值定理与导数联系起来。二阶导数只用来判断 $f'$ 的增减。
