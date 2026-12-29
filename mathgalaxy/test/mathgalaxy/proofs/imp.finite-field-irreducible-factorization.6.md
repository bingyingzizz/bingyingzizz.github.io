# 用根生成的子域判断因子的次数
`imp.finite-field-irreducible-factorization` · 推出 · strong 边 · 根 `../`

`prop.finite-field-degree-model` 有限域扩张的次数与分裂域 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `lem.adjoin-root` 添入一个根的次数上界 → `cor.finite-field-irreducible-factorization` 有限域上 Frobenius 多项式的不可约分解

反之，若 $d=\deg f$ 整除 $n$，由添根引理可在一个 $d$ 次扩张中取 $f$ 的根 $\alpha$。由有限域扩张判据及有限域的唯一性中的根集刻画，$\alpha^{q^d}=\alpha$。反复取 $q^d$ 

> 续见 proofs/imp.finite-field-irreducible-factorization.7.md
