# 先通分，再从下方逼近实指数
`imp.real-power` · 推出 · strong 边 · 根 `../`

`thm.nth-root` n 次方根 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.power-rules` 整数指数律 + `def.real-power` 有理指数与实数指数幂 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 + `prop.integer-power-exponent-monotone` 正底数整数幂关于指数的单调性 → `prop.real-power-laws` 实指数幂的良定义性与加法律

，由 `cor.archimedean-epsilon` 可取 $n$ 使右端小于 $\varepsilon$。因此任何小于 $b$ 的数都不是上界，故上确界就是 $b$。

> 续见 proofs/imp.real-power.6.md
