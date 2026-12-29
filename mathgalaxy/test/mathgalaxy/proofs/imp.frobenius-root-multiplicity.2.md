# 用 Frobenius 幂与可分因子计算重数
`imp.frobenius-root-multiplicity` · 推出 · strong 边 · 根 `../`

`thm.factor-theorem` 因式定理与根 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.polynomial-bezout` 多项式的 Bézout 等式 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `def.formal-derivative` 形式导数 → `cor.frobenius-root-multiplicity` 正特征下根的精确重数

**$h(\gamma)\ne0$。** 按 `def.formal-derivative` 逐项比较系数，$(Yh)'=h+Yh'$，又 $(\gamma h)'=\gamma h'$，故 $g'=h+(Y-\gamma)h'$，$g'(\gamma)=h(\gamma)$。$g$ 可分，即在分裂域中无重根，由 `thm.multiple-root-gcd` 得 $\gcd(g,g')=1$。由 $F[Y]$ 中的 Bézout 等式，存在 $u,v\in F[Y]$ 使 $ug+vg'=1$。若 $h(\gamma)=0$，则 $g(\gamma)=g'(\gamma)=0$，在 $M$ 中代入 $\gamma$ 得 

> 续见 proofs/imp.frobenius-root-multiplicity.3.md
