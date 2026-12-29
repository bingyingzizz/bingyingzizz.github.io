# 把理想的包含翻译为生成元的整除
`imp.poly-quotient-field-iff-irreducible` · 推出 · strong 边 · 根 `../`

`prop.monic-ideal-generator` 多项式理想的唯一首一生成元 + `prop.prime-ideal` 素理想与极大理想 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 → `prop.poly-quotient-field-iff-irreducible` 不可约与商环成域

由 `prop.polynomial-ring-domain` 的乘积次数公式，$f$ 不能整除 $1$，所以 $(f)$ 是真理想。若 $f=gh$ 且两因子都有正次数，则 $(f)\subseteq(g)$。由于 $\deg g<\deg f$，$g\notin(f)$。又因 $g$ 非常数，$(g)$ 仍是真理想，故 $(f)$ 不极大。

反过来，若 $(f)$ 不极大，取严格包含它的真理想 $I$。由 `prop.monic-ideal-generator`，$I=(g)$，于是 $f=gh$。若 $g$ 是常数，则 $I$ 为全环。若 $h$ 是常数，则 $(g)=(f)$。两者都矛盾，所以这是正次数因子的分解。

> 续见 proofs/imp.poly-quotient-field-iff-irreducible.2.md
