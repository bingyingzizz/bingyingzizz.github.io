# 用根生成的子域判断因子的次数
`imp.finite-field-irreducible-factorization` · 推出 · strong 边 · 根 `../`

`prop.finite-field-degree-model` 有限域扩张的次数与分裂域 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `lem.adjoin-root` 添入一个根的次数上界 → `cor.finite-field-irreducible-factorization` 有限域上 Frobenius 多项式的不可约分解

在 $E$ 中已有 $q^n$ 个互异根。由根数及重数上界，根的重数之和不超过 $\deg P=q^n$，所以每个根的重数恰为一。由于 $P$ 首一且次数为 $q^n$，它恰为这些一次因式的乘

> 续见 proofs/imp.finite-field-irreducible-factorization.3.md
