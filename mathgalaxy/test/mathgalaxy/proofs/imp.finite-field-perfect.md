# 有限集上的 Frobenius 单射必满
`imp.finite-field-perfect` · 推出 · strong 边 · 根 `../`

`thm.finite-field-cardinality` 有限域的元素个数 + `prop.frobenius-endomorphism` Frobenius 同态 + `prop.perfect-positive-char-criterion` 正特征完全域的 Frobenius 判据 → `cor.finite-field-perfect` 有限域是完全域

由有限域的元素个数公式，$F$ 的特征为素数 $p$。Frobenius 同态 $a\mapsto a^p$ 是单射。它在有限集 $F$ 上的像与 $F$ 元素个数相同，故像就是 $F$。由 `prop.perfect-positive-char-criterion`，$F$ 是完全域。

> 结论：有限域 $F$ 的特征为素数 $p$，且 $a\mapsto a^p$ 是 $F$ 到自身的满射，所以 $F$ 是完全域。
