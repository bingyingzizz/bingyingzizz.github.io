# 完备性（确界原理）$\implies \mathbb{R}$ 不可数（闭区间套 + 对角线）
`imp.real-uncountable` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `thm.schroder-bernstein` Schröder–Bernstein 定理 + `thm.cantor` Cantor 定理 + `lem.archimedean` Archimedes 性质 + `thm.monotone-convergence` 单调有界定理 → `thm.real-uncountable` ℝ 不可数

反过来 $\mathcal{P}(\mathbb{N}) \to \mathbb{R}$ 把子集送到 $\sum_{j=1}^{\infty}2b_j3^{-j}$，其中 $b_j$ 是按自然数递增顺序排列的第 $j$ 个指示值。部分和递增且由有限等比求和知前 $n$ 项和至多为 $1-3^{-n}$，故由 `thm.monotone-convergence` 收敛。在首个不同的位置 $k$，差的绝对值为 $2\cdot3^{-k}$，而其后各项差的绝对值之和至多是 $3^{-k}$，故像不同。两边都有单射，由 Schröder–Bernstein 得 $\#\mathbb{R} = \#\mathcal{P}(\mathbb{N}) = 2^{\aleph_0}$。

再由 **Cantor 定理** $\#\mathcal{P}(\mathbb{N}) > \#\mathbb{N} = \aleph_0$，即

$$\#\mathbb{R} = 2^{\aleph_0} > \aleph_0$$
