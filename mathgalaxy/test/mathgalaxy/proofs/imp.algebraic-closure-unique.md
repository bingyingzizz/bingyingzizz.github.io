# 延拓部分嵌入并验证满射
`imp.algebraic-closure-unique` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.isomorphism-extension` 同构延拓 + `def.algebraically-closed` 代数闭域 → `thm.algebraic-closure-unique` 代数闭包的唯一性

将中间域 $K\subseteq M\subseteq E$ 上的 $K$-嵌入 $\sigma:M\to\Omega$ 按延拓排序。基域的包含映射给出一个元素。非空链中的映射彼此相容，取并便得到定义在各定义域之并上的嵌入，因为任意两个元素同属链中某个定义域。由 `lem.zorn` 取极大嵌入。

> 续见 proofs/imp.algebraic-closure-unique.2.md
