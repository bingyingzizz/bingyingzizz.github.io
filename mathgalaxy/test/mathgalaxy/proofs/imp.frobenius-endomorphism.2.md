# 模素数消去二项展开的中间项
`imp.frobenius-endomorphism` · 推出 · strong 边 · 根 `../`

`thm.binomial` 二项式定理 + `prop.zmodn-field` 剩余类环的域判据 + `def.binomial-coefficient` 二项式系数 + `prop.binomial-coefficient-laws` 二项式系数的基本性质 + `lem.field-hom-injective` 保单位域同态为单射 + `def.ring` 环 + `prop.prime-subfield` 域的特征与素域分类 → `prop.frobenius-endomorphism` Frobenius 同态

交换律给出 $(ab)^p=a^pb^p$，且 $1^p=1$。零次迭代为恒等映射，逐次复合即得迭代公式。若 $A$ 是域，则 $p$ 在整数到 $A$ 的自然环同态的核中。由 `prop.prime-subfield`，该核由域的特征这一素数生成，这个素数整除 $p$，故特征等于 $p$。各次迭代都是保单位域同态，由保单位域同态的单射性可知它是单射。

> 设 $p$ 为素数，含幺交换环 $A$ 满足 $p\cdot1_A=0$。映射 $a\mapsto a^p$ 及其迭代 $a\mapsto a^{p^r}$ 都是保幺环自同态，在域上还是单射，此时域的特征为 $p$。
