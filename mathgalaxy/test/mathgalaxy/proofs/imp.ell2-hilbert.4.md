# 按阈值计数支撑，在有限坐标上取极限
`imp.ell2-hilbert` · 推出 · strong 边 · 根 `../`

`def.ell2-space` ℓ²(I) + `def.hilbert-space` Hilbert 空间 + `def.orthonormal-set` 完备标准正交族 + `thm.cauchy-criterion` Cauchy 收敛准则 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.rearrangement` 重排不变性 + `thm.monotone-convergence` 单调有界定理 + `lem.archimedean` Archimedes 性质 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 + `prop.inner-induced-metric` 内积诱导范数与距离 → `prop.ell2-hilbert` 平方可和族的可数支撑与完备性

$\varepsilon/2$。对任意有限 $J\subset I$，令 $m\to\infty$ 得 $\sum_{i\in J}|x_i-x_i^{(n)}|^2\le\varepsilon^2/4$。故 $x-x^{(n)}$ 平方可和，$x$ 也平方可和，且 $\|x-x^{(n)}\|_2\le\varepsilon/2$。
坐标向量显然标准正交。由上确界定义取有限 $J$ 使 $\sum_{i\in J}|x_i|^2>\|x\|_2^2-\varepsilon^2$，则删去 $J$ 外坐标的截断与 $x$ 距离小于 $\varepsilon$，故稠密张成。
