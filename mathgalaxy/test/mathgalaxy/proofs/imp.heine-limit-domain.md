# 由定义直接推出，反向取逐次靠近的反例列
`imp.heine-limit-domain` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.function-limit` 函数极限 + `lem.archimedean` Archimedes 性质 + `def.countable-choice` 可数选择公理 + `def.metric-continuity` 度量空间的连续 → `thm.heine-function-limit` 函数极限的 Heine 判据

**函数极限的判据。** 设函数极限为 $L$，$(x_n)$ 取值于 $D\setminus\{x_0\}$ 且趋于 $x_0$。给定 $\varepsilon>0$，取函数极限定义中的 $\delta$。由数列极限的定义，存在 $N$，使 $n\ge N$ 时 $0<|x_n-x_0|<\delta$，即 $x_n$ 落在这个去心邻域内，于是 $|f(x_n)-L|<\varepsilon$。故 $f(x_n)\to L$。

> 续见 proofs/imp.heine-limit-domain.2.md
