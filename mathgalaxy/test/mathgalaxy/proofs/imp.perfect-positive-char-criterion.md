# 对特征次幂方程分解因子，对标准形式逐项开根
`imp.perfect-positive-char-criterion` · 推出 · strong 边 · 根 `../`

`prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据 + `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.irreducible-poly` 不可约多项式 + `def.bijection` 单射 / 满射 / 双射 → `prop.perfect-positive-char-criterion` 正特征完全域的 Frobenius 判据

设 $F$ 完全。任取 $a\in F$，由 `thm.splitting-field-exists`，在 $X^p-a$ 的分裂域中取一个根 $\beta$。在该域的多项式环中应用 `prop.frobenius-endomorphism`，得到 $X^p-a=(X-\beta)^p$。由 `thm.poly-ufd`，在 $F[X]$ 中可取 $X^p-a$ 的首一不可约因子 $u$，且在分裂域中 $u=(X-\beta)^d$，其中 $d\ge1$。由 

> 续见 proofs/imp.perfect-positive-char-criterion.2.md
