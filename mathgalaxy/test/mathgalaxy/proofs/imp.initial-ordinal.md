# 在等势的序数中取最小者
`imp.initial-ordinal` · 推出 · strong 边 · 根 `../`

`def.cardinal` 基数 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `prop.nat-well-order` 自然数的良序性 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `prop.initial-ordinal` 基数的初始序数代表

**第 1 条。** 由 `prop.nat-well-order`，$\omega$ 是序数，它的元素即各个自然数也是序数。设 $n$ 是自然数，$m\in n$，则 $m$ 是有限集 $n$ 的真子集。由 `prop.finite-set-laws`，两者不等势。$\omega$ 的每个元素都是有限集，而 $\omega$ 是无限集，所以 $\omega$ 也不与自己的任何元素等势。

> 续见 proofs/imp.initial-ordinal.2.md
