# 用 Frobenius 幂与可分因子计算重数
`imp.frobenius-root-multiplicity` · 推出 · strong 边 · 根 `../`

`thm.factor-theorem` 因式定理与根 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.polynomial-bezout` 多项式的 Bézout 等式 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `def.formal-derivative` 形式导数 → `cor.frobenius-root-multiplicity` 正特征下根的精确重数

**重数。** $M[X]$ 是满足 $p\cdot1=0$ 的含幺交换环。由 Frobenius 同态迭代 $e$ 次，$(X-\beta)^q=X^q-\beta^q=X^q-\gamma$。代入 $Y=X^q$，得
$$f(X)=g(X^q)=(X-\beta)^q\,h(X^q).$$
$h(X^q)$ 在 $\beta$ 处取值 $h(\gamma)\ne0$，由 `thm.factor-theorem`，$X-\beta$ 不整除 $h(X^q)$。若 $(X-\beta)^{q+1}\mid f$，由 `prop.polynomial-ring-domain`，可在整环 $M[X]$ 中约去 $(X-\beta)^q$ 得

> 续见 proofs/imp.frobenius-root-multiplicity.5.md
