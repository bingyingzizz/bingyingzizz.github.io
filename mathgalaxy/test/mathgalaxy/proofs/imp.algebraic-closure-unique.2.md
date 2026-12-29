# 延拓部分嵌入并验证满射
`imp.algebraic-closure-unique` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.isomorphism-extension` 同构延拓 + `def.algebraically-closed` 代数闭域 → `thm.algebraic-closure-unique` 代数闭包的唯一性

若 $M\ne E$，取 $a\in E\setminus M$。它在 $K$ 上代数，故在 $M$ 上也代数。由 `prop.algebraic-minimal-polynomial`，它在 $M$ 上的极小多项式不可约。将这个多项式的系数经 $\sigma$ 搬到像域。由 `def.algebraically-closed`，所得多项式在 $\Omega$ 中有根。把 $a$ 送到该根，由 `lem.isomorphism-extension` 可将 $\sigma$ 延拓到 $M(a)$，矛盾。于是 $M=E$。

> 续见 proofs/imp.algebraic-closure-unique.3.md
