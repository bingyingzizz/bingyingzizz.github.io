# 先通分，再从下方逼近实指数
`imp.real-power` · 推出 · strong 边 · 根 `../`

`thm.nth-root` n 次方根 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.power-rules` 整数指数律 + `def.real-power` 有理指数与实数指数幂 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 + `prop.integer-power-exponent-monotone` 正底数整数幂关于指数的单调性 → `prop.real-power-laws` 实指数幂的良定义性与加法律

集合 $T := \{a^{q} : q \in \mathbb{Q},\ q < x\}$ 非空（有理数稠密取 $q < x$）且有上界：取有理 $q_{1}$ 使 $x < q_{1}$，由 $a > 1$ 时 $a^{q}$ 关于 $q$ 递增（通分后取共同分母次幂，按 `prop.integer-power-exponent-monotone` 比较整数次幂；反之，正数取同一次正整数幂严格保序）知 $a^{q} < a^{q_{1}}$ 对一切 $q < x$ 成立。

> 续见 proofs/imp.real-power.4.md
