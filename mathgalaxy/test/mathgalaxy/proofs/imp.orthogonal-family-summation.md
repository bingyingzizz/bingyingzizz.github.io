# 有限正交和的平方恒等式与完备性
`imp.orthogonal-family-summation` · 推出 · strong 边 · 根 `../`

`prop.inner-pythagoras` 内积空间的勾股定理 + `def.complete` 完备 + `def.net` 网 + `def.bound` 界与确界 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 + `lem.archimedean` Archimedes 性质 + `def.topological-convergence` 极限（滤子/网） → `prop.orthogonal-family-summation` 正交族的可求和判据

对每个有限集 $J$ 由 `prop.inner-pythagoras` 归纳得 $\|s_J\|^2=\sum_{i\in J}\|v_i\|^2$。若 $S<\infty$，用可数选择取有限集 $F_n$ 使 $\sum_{i\in F_n}\|v_i\|^2>S-2^{-n}$，并以此前各集的有限并替代 $F_n$，使其递增。对 $m\ge n$，
$$\|s_{F_m}-s_{F_n}\|^2=\sum_{i\in F_m\setminus F_n}\|v_i\|^2<2^{-n}.$$
因此 $(s_{F_n})$ 是 Cauchy 列，由完备性趋于某个 $s\in H$。若任意有限集 $J\supseteq F_n$，同样有 

> 续见 proofs/imp.orthogonal-family-summation.2.md
