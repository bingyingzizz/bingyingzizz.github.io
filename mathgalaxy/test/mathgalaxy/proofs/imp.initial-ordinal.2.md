# 在等势的序数中取最小者
`imp.initial-ordinal` · 推出 · strong 边 · 根 `../`

`def.cardinal` 基数 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `prop.nat-well-order` 自然数的良序性 + `prop.finite-set-laws` 有限集的基本性质 + `thm.schroder-bernstein` Schröder–Bernstein 定理 → `prop.initial-ordinal` 基数的初始序数代表

**第 2 条。** 取 $A$ 上的一个良序。由 `thm.wellorder-ordinal`，$A$ 与某个序数 $\alpha$ 等势。由 `prop.ordinal-successor-limit`，$\alpha+1$ 是序数。由 `thm.ordinal-trichotomy`，$\alpha+1$ 中与 $A$ 等势的序数组成非空集合，它有最小元 $\kappa$。不属于 $\alpha+1$ 的序数都大于 $\alpha$，所以 $\kappa$ 是所有与 $A$ 等势的序数中最小的。若某个 $\beta\in\kappa$ 与 $\kappa$ 等势，它就与 $A$ 等势，与最小性矛盾，故 $\kappa$ 是初始序数。

> 续见 proofs/imp.initial-ordinal.3.md
