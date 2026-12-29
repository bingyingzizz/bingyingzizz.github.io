# 由定义直接推出，反向取逐次靠近的反例列
`imp.heine-limit-domain` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.function-limit` 函数极限 + `lem.archimedean` Archimedes 性质 + `def.countable-choice` 可数选择公理 + `def.metric-continuity` 度量空间的连续 → `thm.heine-function-limit` 函数极限的 Heine 判据

反之，设函数极限的条件对 $L$ 不成立。否定量词，存在固定的 $\varepsilon>0$，使每个 $\delta>0$ 都有 $x\in D$ 满足 $0<|x-x_0|<\delta$ 且 $|f(x)-L|\ge\varepsilon$。对每个正整数 $n$ 取 $\delta=1/n$，选出一个这样的 $x_n$。这里用到 `def.countable-choice`。由 `lem.archimedean` 得 $1/n\to0$，故 $x_n\to x_0$，而 $f(x_n)$ 不趋于 $L$，与数列条件矛盾。

**连续性的判据。** 设 $x_0\in D$。

> 续见 proofs/imp.heine-limit-domain.3.md
