# 对特征次幂方程分解因子，对标准形式逐项开根
`imp.perfect-positive-char-criterion` · 推出 · strong 边 · 根 `../`

`prop.perfect-field-polynomial-criterion` 完全域的不可约多项式判据 + `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式 + `prop.frobenius-endomorphism` Frobenius 同态 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.irreducible-poly` 不可约多项式 + `def.bijection` 单射 / 满射 / 双射 → `prop.perfect-positive-char-criterion` 正特征完全域的 Frobenius 判据

反之，设 Frobenius 同态满射。若不可约多项式 $f\in F[x]$ 有重根，由 `thm.irreducible-frobenius-form` 的重根判据，可写 $f(x)=\sum_j b_jx^{pj}$。逐个取 $d_j\in F$ 使 $d_j^p=b_j$。交换环 $F[x]$ 也具有特征 $p$，故
$$f(x)=\left(\sum_j d_jx^j\right)^p.$$
括号内的多项式非常数，且 $p\ge2$，这与不可约性

> 续见 proofs/imp.perfect-positive-char-criterion.4.md
