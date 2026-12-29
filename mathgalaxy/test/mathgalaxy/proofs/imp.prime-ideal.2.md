# 用零因子与理想对应刻画商环
`imp.prime-ideal` · 推出 · strong 边 · 根 `../`

`prop.field-iff-trivial-ideals` 域的理想判据 + `prop.quotient-ring-construction` 商环的运算与自然投影 + `prop.quotient-ideal-correspondence` 商环的理想对应 + `def.prime-ideal` 素理想 + `def.int-domain` 整环 + `def.maximal-ideal` 极大理想 → `prop.prime-ideal` 素理想与极大理想

**(ii)** 由 `prop.quotient-ideal-correspondence`，包含 $M$ 的理想与商环的理想保序一一对应。$M$ 和 $A$ 分别对应零理想和整个商环。因此严格介于 $M$ 与 $A$ 之间的理想，恰好对应于 $A/M$ 的非零真理想。故 $M$ 是极大理想当且仅当 $A/M$ 只有零理想和整个商环。商环非零、含幺且交换，由 `prop.field-iff-trivial-ideals`，这恰好等价于它是域。

> 含幺交换环的真理想为素理想，当且仅当商环是整环；为极大理想，当且仅当商环是域。
