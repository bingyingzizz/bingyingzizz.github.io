# 从一个根到完全分裂
`imp.algebraically-closed-criteria` · 推出 · strong 边 · 根 `../`

`thm.factor-theorem` 因式定理与根 + `thm.poly-ufd` K[x] 是唯一分解整环 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `prop.algebraically-closed-criteria` 代数闭域的多项式判据

**一推二。** 非常数多项式分解后至少有一个一次因子。这个因子的根就在 $K$ 中，代入原式也得零。

**二推三。** 取不可约多项式 $p$。由假设它有根 $a$，因式定理给出 $p=(x-a)q$。不可约性迫使 $q$ 为非零常数。反过来，由乘积次数公式，两个正次数多项式的积至少为二次，故一次多项式不可约。

> 续见 proofs/imp.algebraically-closed-criteria.2.md
