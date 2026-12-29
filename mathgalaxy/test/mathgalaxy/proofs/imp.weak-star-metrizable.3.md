# 有限坐标分离与可数加权距离
`imp.weak-star-metrizable` · 推出 · strong 边 · 根 `../`

`prop.metric-ball-basis` 度量开球基与分离性 + `prop.weak-star-net` 弱星收敛的判据 + `def.countable-choice` 可数选择公理 + `prop.finite-dimensional-subspace-closed` 有限维子空间的闭性 + `thm.hahn-banach` Hahn–Banach 定理 + `def.vs` 代数基 + `thm.geometric-series` 几何级数 + `prop.banach-hamel-uncountable` 无限维 Banach 空间的代数基不可数 → `prop.weak-star-metrizable` 全对偶空间的弱星可度量性

反之，零空间的对偶为单点。其余情形将基列为 $(x_n)_{n\ge1}$，有限时允许重复。令
$$d(f,g)=\sum_{n\ge1}2^{-n}\min\{1,|(f-g)(x_n)|\}.$$
截断保持非负数的次可加性，故满足三角不等式。对称性显然，若距离为零，则在基上相同，因而处处相同。几何级数给出前 $N$ 项后的尾和至多 $2^{-N}$。给定半径 $r>0$，先使尾和小于 $r/2$，再限制前 $N$ 个坐标差的模都小于 $r/2$，就得到包含于距离球的弱星邻域。反向由第 $n$ 

> 续见 proofs/imp.weak-star-metrizable.4.md
