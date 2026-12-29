# 用根生成的子域判断因子的次数
`imp.finite-field-irreducible-factorization` · 推出 · strong 边 · 根 `../`

`prop.finite-field-degree-model` 有限域扩张的次数与分裂域 + `thm.finite-field-unique` 有限域的唯一性 + `prop.root-bound` 根的个数不超过次数 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 + `thm.tower-degree` 有限扩张的塔式次数公式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `lem.adjoin-root` 添入一个根的次数上界 → `cor.finite-field-irreducible-factorization` 有限域上 Frobenius 多项式的不可约分解

次幂共 $n/d$ 次，得到 $\alpha^{q^n}=\alpha$。于是 $P(\alpha)=0$，由求值核判据，$f\mid P$。由多项式唯一分解，因 $P$ 首一且无重根，每个这样的首一不可约因子恰出现一次

> 续见 proofs/imp.finite-field-irreducible-factorization.8.md
