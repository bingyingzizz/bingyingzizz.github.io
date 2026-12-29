# 按阈值计数支撑，在有限坐标上取极限
`imp.ell2-hilbert` · 推出 · strong 边 · 根 `../`

`def.ell2-space` ℓ²(I) + `def.hilbert-space` Hilbert 空间 + `def.orthonormal-set` 完备标准正交族 + `thm.cauchy-criterion` Cauchy 收敛准则 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.rearrangement` 重排不变性 + `thm.monotone-convergence` 单调有界定理 + `lem.archimedean` Archimedes 性质 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 + `prop.inner-induced-metric` 内积诱导范数与距离 → `prop.ell2-hilbert` 平方可和族的可数支撑与完备性

$2|x_i\overline{y_i}|\le|x_i|^2+|y_i|^2$ 知绝对值的部分和单调有界。由单调收敛定理和绝对收敛判据，内积级数收敛。由重排不变性，和与枚举次序无关。在相关支撑的并上使用同一枚举，有限部分和的线性及共轭对称性传到极限。每个有限子集上的平方和都不超过枚举所得总和，反向不等式由上确界定义得到，所以 

> 续见 proofs/imp.ell2-hilbert.3.md
