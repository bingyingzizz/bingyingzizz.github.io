# 对特征次幂方程分解因子，对标准形式逐项开根
`imp.perfect-positive-char-criterion` · 推出 · strong 边 · 根 `../`

`prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据 + `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.irreducible-poly` 不可约多项式 + `def.bijection` 单射 / 满射 / 双射 → `prop.perfect-positive-char-criterion` 正特征完全域的 Frobenius 判据

矛盾。故每个不可约多项式都可分，再用完全域的不可约多项式判据即得结论。

> 结论：设域 $F$ 的特征为素数 $p$。则 $F$ 完全当且仅当 Frobenius 同态 $x\mapsto x^p$ 在 $F$ 上满射。
