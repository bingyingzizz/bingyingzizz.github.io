# 用 Zorn 引理选取与子表示直和的极大分量族
`imp.subquotient` · 推出 · strong 边 · 根 `../`

`def.semisimple-representation` 半单表示 + `prop.quotient-representation-construction` 商表示的良定义与投影 + `lem.zorn` Zorn 引理 + `def.subrepresentation` 子表示 + `def.irreducible-representation` 不可约表示 + `def.direct-sum-representation` 表示的直和 → `prop.semisimple-subquotient` 半单表示的子与商

构于半单的 $U$。沿 $U$ 投影到 $W$ 的映射因两项均在作用下稳定而与作用交换。于是$W$ 是各 $S_i$ 的像之和，每个非零像都不可约，因为投影限制在 $S_i$ 上的核是子表示，像非零时核只能为零，此时该像同构于 $S_i$。再用 Zorn 引理在这些非零像中选一个极大的直和子族（每个线性关系只涉及有限项，故链的并仍为直和）。未选的像若不在该直和中，便与之交零，可再加入。因此此直和等于 $W$。
