# 先通分，再从下方逼近实指数
`imp.real-power` · 推出 · strong 边 · 根 `../`

`thm.nth-root` n 次方根 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.power-rules` 整数指数律 + `def.real-power` 有理指数与实数指数幂 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 + `prop.integer-power-exponent-monotone` 正底数整数幂关于指数的单调性 → `prop.real-power-laws` 实指数幂的良定义性与加法律

**有理指数良定义。** 设 $m/n = m'/n'$（$n, n' \ge 1$），则 $mn' = m'n$。先用整数指数律比较两个幂。

$$(a^{m})^{n'} = a^{mn'} = a^{m'n} = (a^{m'})^{n}.$$

由 `thm.nth-root` 的唯一性（两边都为正），$\sqrt[nn']{(a^{m})^{n'}} = \sqrt[nn']{(a^{m'})^{n}}$，即 $\sqrt[n]{a^{m}} = \sqrt[n']{a^{m'}}$。所以 $a^{r}$ 只依赖 $r$。

> 续见 proofs/imp.real-power.2.md
