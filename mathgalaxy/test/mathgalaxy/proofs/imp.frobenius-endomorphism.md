# 模素数消去二项展开的中间项
`imp.frobenius-endomorphism` · 推出 · strong 边 · 根 `../`

`thm.binomial` 二项式定理 + `prop.zmodn-field` 剩余类环的域判据 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `lem.field-hom-injective` 保单位域同态为单射 + `def.ring` 环 + `prop.prime-subfield` 域的特征与素域分类 → `prop.frobenius-endomorphism` Frobenius 同态

当 $0<k<p$ 时，整数等式 $k\binom pk=p\binom{p-1}{k-1}$ 在剩余类域 $\mathbb F_p$ 中右端为零，而 $k$ 可逆。故 $p$ 整除 $\binom pk$。由 $p\cdot1_A=0$，这些系数在 $A$ 中全为零。二项式定理给出 $(a+b)^p=a^p+b^p$。

> 续见 proofs/imp.frobenius-endomorphism.2.md
