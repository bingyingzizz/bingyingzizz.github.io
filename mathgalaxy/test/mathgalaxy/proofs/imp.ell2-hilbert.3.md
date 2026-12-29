# 按阈值计数支撑，在有限坐标上取极限
`imp.ell2-hilbert` · 推出 · strong 边 · 根 `../`

`def.ell2-space` ℓ²(I) + `def.hilbert-space` Hilbert 空间 + `def.orthonormal-set` 完备标准正交族 + `thm.cauchy-criterion` Cauchy 收敛准则 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.rearrangement` 重排不变性 + `thm.monotone-convergence` 单调有界定理 + `lem.archimedean` Archimedes 性质 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 + `prop.inner-induced-metric` 内积诱导范数与距离 → `prop.ell2-hilbert` 平方可和族的可数支撑与完备性

$\langle x,x\rangle=\|x\|_2^2$，且仅零向量取零。由 `prop.inner-induced-metric`，这个内积诱导的范数正是上述范数，两点的距离就是差向量的范数。
设 $(x^{(m)})$ 是 Cauchy 列。由于 $|x_i^{(m)}-x_i^{(n)}|\le\|x^{(m)}-x^{(n)}\|_2$，每个坐标收敛到某个 $x_i$（复数分实虚部）。给定 $\varepsilon>0$，取 $N$ 使 $m,n\ge N$ 时两向量之差的范数小于 

> 续见 proofs/imp.ell2-hilbert.4.md
