# 把任意正规闭包识别为同一多项式的分裂域
`imp.normal-closure-unique` · 推出 · strong 边 · 根 `../`

`thm.normal-closure-exists-unique` 正规闭包的存在性 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.splitting-field-same-ambient` 共同扩张内分裂域唯一 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-closure` 正规闭包 + `def.normal-extension` 正规扩张 + `def.splitting-field` 分裂域 → `cor.normal-closure-unique` 正规闭包的唯一性

相等。

> 结论：设 $K/F$ 有限，取 $K=F(\alpha_1,\ldots,\alpha_n)$，令 $f=\prod_{i=1}^n m_{\alpha_i,F}$，其中各因子是生成元在 $F$ 上的极小多项式。每个正规闭包都是 $f$ 在 $K$ 上的分裂域，任意两个之间存在逐点固定 $K$ 的同构。若它们同在一个扩域中且含同一个 $K$，则两者相等。这个同构本身不必唯一。
