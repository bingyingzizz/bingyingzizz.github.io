# 先通分，再从下方逼近实指数
`imp.real-power` · 推出 · strong 边 · 根 `../`

`thm.nth-root` n 次方根 + `lem.archimedean` Archimedes 性质 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.power-rules` 指数律与幂的单调性 + `def.real-power` 有理指数与实数指数幂 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.nonnegative-power-monotone` 非负底数的正整数幂严格递增 → `prop.real-power-laws` 实指数幂的良定义性与加法律

**指数加法。** 给定实数 $x,y$，由确界定义对所有有理 $r<x,s<y$ 有 $a^ra^s\le a^{x+y}$。先对 $s$ 再对 $r$ 取上确界（若 $c>0$，则 $u$ 是所有 $ct$ 的上界当且仅当 $u/c$ 是所有 $t$ 的上界，所以取上确界也只需乘以 $c$），得 $a^xa^y\le a^{x+y}$。反之，若有理数 $t<x+y$，由 `lem.archimedean` 取有理数 $t-y<r<x$，令 $s=t-r<y$。于是 $a^t=a^ra^s\le a^xa^y$，对 $t$ 取上确界即得反向不等式。

> 续见 proofs/imp.real-power.6.md
