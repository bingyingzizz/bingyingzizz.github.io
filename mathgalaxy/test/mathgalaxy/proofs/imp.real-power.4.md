# 先通分，再从下方逼近实指数
`imp.real-power` · 推出 · strong 边 · 根 `../`

`thm.nth-root` n 次方根 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.power-rules` 整数指数律 + `def.real-power` 有理指数与实数指数幂 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 + `prop.integer-power-exponent-monotone` 正底数整数幂关于指数的单调性 → `prop.real-power-laws` 实指数幂的良定义性与加法律

故由实数的确界性质，$a^{x} := \sup T$ 存在，且因 $T$ 至少含一个正元素而为正。若 $x$ 本身有理，记相应有理幂为 $b$，它是上界。又 $a^{x-1/n}=b/a^{1/n}$（有理指数加法与倒数律），且 $0\le a^{1/n}-1\le(a-1)/n$，因为把 $a-1$ 分解为根减一乘以含 $n$ 项的几何和，和中每项至少为一。于是 $0<b-b/a^{1/n}\le b(a-1)/n$。给定 $\varepsilon>0$

> 续见 proofs/imp.real-power.5.md
