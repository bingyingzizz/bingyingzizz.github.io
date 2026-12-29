# 将互素关系乘以另一个因子
`imp.bezout-irreducible-prime` · 推出 · strong 边 · 根 `../`

`prop.bezout-gcd` Bézout 整环的二元判据 + `def.irreducible-element` 不可约元 + `def.prime-element` 素元 + `def.associate-elements` 相伴元 + `def.ring-unit` 环的可逆元 → `prop.bezout-irreducible-prime` Bézout 整环中的不可约元是素元

设 $p$ 不可约且 $p\mid ab$。若 $p\mid a$ 已有结论，否则由 Bézout 整环的二元判据，取 $d=up+va$ 为 $p,a$ 的最大公因子。写 $p=dr$。若 $r$ 是单位，则 $p$ 与 $d$ 相伴，由 $d\mid a$ 得 $p\mid a$，矛盾。故 $d$ 为单位。等式 $db=upb+vab$ 右边被 $p$ 整除，乘以 $d^{-1}$ 得 $p\mid b$。
