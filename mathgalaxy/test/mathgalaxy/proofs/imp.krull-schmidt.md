# 用局部性匹配直和项，再对同一个子表示取商
`imp.krull-schmidt` · 推出 · strong 边 · 根 `../`

`def.indecomposable-representation` 不可分解表示 + `lem.iso-factorization` 同构因子引理 + `lem.endomorphism-local` 自同态环是局部环 + `prop.quotient-representation-construction` 商表示的良定义与投影 → `thm.krull-schmidt` Krull–Schmidt 定理

**存在性。** 对维数归纳。零空间取空直和。非零表示若不可分解，本身就是所需的一项。否则把它拆成两个非零子表示的直和，两项维数都严格下降，分别分解即可。

> 续见 proofs/imp.krull-schmidt.2.md
