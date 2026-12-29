# 延拓部分嵌入并验证满射
`imp.algebraic-closure-unique` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.isomorphism-extension` 同构延拓 + `def.algebraically-closed` 代数闭域 → `thm.algebraic-closure-unique` 代数闭包的唯一性

若 $E$ 也代数闭，任取 $b\in\Omega$。它在 $K$ 上的极小多项式在 $E$ 上分裂。对这个分解应用任意 $K$-嵌入 $E\to\Omega$，所得一次因子仍分解同一个多项式。因此 $b$ 必是其中一个因子的根，属于像域。

> 结论：$K$ 的每个代数扩张 $E$ 都有逐点固定 $K$ 的嵌入 $E\to\Omega$，其中 $\Omega$ 是 $K$ 的代数闭包。当 $E$ 也是代数闭包时，每个这样的嵌入都是同构。
