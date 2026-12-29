# 清分母、提出容度并比较两次表示
`imp.primitive-normalization` · 推出 · strong 边 · 根 `../`

`prop.ufd-gcd` 唯一分解整环是最大公因子整环 + `def.field-of-fractions` 分式域 + `def.polynomial-content` 多项式的容度与本原多项式 + `prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.domain-cancellation` 整环的消去律 + `def.ufd` 唯一分解整环 + `def.associate-elements` 相伴元 + `def.domain-gcd` 整环的最大公因子 → `prop.primitive-normalization` 多项式的本原化与数乘唯一性

若 $h=cu=c'v$ 是两个本原表示，则 $u=(c'/c)v$。在分式域中把 $c'/c$ 写成 $r/s$，其中 $r,s\in R$ 均非零。由唯一分解可约去所有共同的不可约因子，故可设 $r,s$ 没有共同的不可约因子。由 $su=rv$，若不可约元 $p$ 整除 $s$，则对 $v$ 的每个系数 $v_i$ 都有 $p\mid rv_i$。由唯一分解的素元判据，$p$ 为素元，且 $p\nmid r$，故 $p$ 整除 $v$ 所有系数，矛盾。于是 $s$ 是单位。交换两者同理得 $r$ 是单位，故 $c'/c\in R^\times$。
