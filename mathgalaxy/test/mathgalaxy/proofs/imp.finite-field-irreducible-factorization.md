# 用根生成的子域判断因子的次数
`imp.finite-field-irreducible-factorization` · 推出 · strong 边 · 根 `../`

`prop.finite-field-degree-model` 有限域扩张的次数与分裂域 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `lem.adjoin-root` 添入一个根的次数上界 → `cor.finite-field-irreducible-factorization` 有限域上 Frobenius 多项式的不可约分解

由有限域扩张的次数与分裂域判据，取 $n$ 次扩张 $E/\mathbb F_q$，其元素个数为 $q^n$。由有限域的唯一性中的根集刻画，$E$ 的每个元素都满足 $a^{q^n}=a$，故 $P=X^{q^n}-X$ 

> 续见 proofs/imp.finite-field-irreducible-factorization.2.md
