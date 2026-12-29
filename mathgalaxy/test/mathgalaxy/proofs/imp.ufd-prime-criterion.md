# 用相伴配对比较两个分解
`imp.ufd-prime-criterion` · 推出 · strong 边 · 根 `../`

`def.ufd` 唯一分解整环 + `def.irreducible-element` 不可约元 + `prop.domain-cancellation` 整环的消去律 + `def.prime-element` 素元 + `def.associate-elements` 相伴元 + `def.ring-unit` 环的可逆元 → `prop.ufd-prime-criterion` 唯一分解的素元判据

若 $R$ 是唯一分解整环，设 $p$ 不可约且 $ab=pc$。若 $a$ 或 $b$ 为零，$p$ 整除这个为零的元素。否则由整环无零因子，$ab$ 和 $c$ 均非零。把 $a,b,c$ 各写成一个单位乘以若干不可约因子，允许没有不可约因子。因 $p$ 不能整除单位，$ab$ 是非单位。将每边的单位并入一个不可约因子后，由唯一性，$p$ 必与 $a$ 或 $b$ 的某个不可约因子相伴，因而整除 $a$ 或 $b$。

> 续见 proofs/imp.ufd-prime-criterion.2.md
