# 用范数排除分解，再检验整除性
`imp.irreducible-not-prime` · 推出 · strong 边 · 根 `../`

`prop.ufd-prime-criterion` 唯一分解的素元判据 + `def.int-domain` 整环 + `def.irreducible-element` 不可约元 + `def.prime-element` 素元 + `def.ring-unit` 环的可逆元 → `ex.irreducible-not-prime` 不可约元未必是素元

另一方面，$(1+u)(1-u)=6$ 被 $2$ 整除，而两个因子的常数项都是奇数，都不属于 $2R$。这违反了 `def.prime-element` 的整除条件。若 $R$ 是唯一分解整环，则不可约分解存在，由 `prop.ufd-prime-criterion` 每个不可约元都是素元，矛盾。
