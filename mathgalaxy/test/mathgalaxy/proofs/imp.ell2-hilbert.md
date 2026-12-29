# 按阈值计数支撑，在有限坐标上取极限
`imp.ell2-hilbert` · 推出 · strong 边 · 根 `../`

`def.ell2-space` ℓ²(I) + `def.hilbert-space` Hilbert 空间 + `def.orthonormal-set` 完备标准正交族 + `thm.cauchy-criterion` Cauchy 收敛准则 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.rearrangement` 重排不变性 + `thm.monotone-convergence` 单调有界定理 + `lem.archimedean` Archimedes 性质 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 + `prop.inner-induced-metric` 内积诱导范数与距离 → `prop.ell2-hilbert` 平方可和族的可数支撑与完备性

若 $x\in\ell^2(I)$，则 $|x_i|\ge1/n$ 的指标数至多为 $n^2\|x\|_2^2$，否则选取更多个这样的坐标就会违反范数上界。每个非零坐标的模都至少为某个 $1/n$，故这些有限集的并就是支撑。由 `prop.countable-union`，它至多可数。由 $|x_i+y_i|^2\le2(|x_i|^2+|y_i|^2)$ 知空间对加法封闭，数乘封闭直接成立。
在两个支撑的并上求和，由 

> 续见 proofs/imp.ell2-hilbert.2.md
