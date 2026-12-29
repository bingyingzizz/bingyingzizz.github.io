# 由不可约多项式的商域延拓同构
`imp.isomorphism-extension` · 推出 · strong 边 · 根 `../`

`thm.simple-extension-structure` 单扩张的结构定理 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.isomorphism-extension` 同构延拓

由单扩张结构定理，两边的单扩张分别由这两个商环表示。因此 $h(\alpha)\mapsto h^\sigma(\alpha')$ 良定义，且用 $\sigma^{-1}$ 构造的映射是它的逆。指定系数和 $\alpha$ 的像后，每个多项式值的像都已确定，故这样的延拓唯一。

> 结论：域同构 $\sigma:F\to F'$ 恰有一个延拓 $F(\alpha)\to F'(\alpha')$ 把 $\alpha$ 送到 $\alpha'$，这里 $\alpha$ 与 $\alpha'$ 分别是不可约多项式 $p$ 与 $p^\sigma$ 的根。
