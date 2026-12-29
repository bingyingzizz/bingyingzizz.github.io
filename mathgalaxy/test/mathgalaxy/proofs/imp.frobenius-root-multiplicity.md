# 用 Frobenius 幂与可分因子计算重数
`imp.frobenius-root-multiplicity` · 推出 · strong 边 · 根 `../`

`thm.factor-theorem` 因式定理与根 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.polynomial-bezout` 多项式的 Bézout 等式 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `def.formal-derivative` 形式导数 → `cor.frobenius-root-multiplicity` 正特征下根的精确重数

任取 $f$ 在分裂域 $M$ 中的一个根 $\beta$，令 $q=p^e$、$\gamma=\beta^q\in M$。则 $g(\gamma)=f(\beta)=0$。由 `thm.factor-theorem`，在 $M[Y]$ 中有 $g(Y)=(Y-\gamma)h(Y)$。

> 续见 proofs/imp.frobenius-root-multiplicity.2.md
