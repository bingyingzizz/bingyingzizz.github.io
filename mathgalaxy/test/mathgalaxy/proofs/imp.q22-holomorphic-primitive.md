# 链式法则与折线路径积分
`imp.q22-holomorphic-primitive` · 推出 · strong 边 · 根 `../`

`def.holomorphic-primitive` 复原函数 + `def.contour-integral` 复围道积分 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `prop.holomorphic-primitive-criterion` 复原函数存在判据

若有 `def.holomorphic-primitive` $F$，则按 `def.contour-integral` 的定义和复链式法则，分段积分 $f(\gamma(t))\gamma'(t)=(F\circ\gamma)'(t)$；由 `thm.ftc-riemann-part2` 分别用于实部、虚部，闭路积分为零。

> 续见 proofs/imp.q22-holomorphic-primitive.2.md
