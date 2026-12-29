# 把任意正规闭包识别为同一多项式的分裂域
`imp.normal-closure-unique` · 推出 · strong 边 · 根 `../`

`thm.normal-closure-exists-unique` 正规闭包的存在性 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.splitting-field-same-ambient` 共同扩张内分裂域唯一 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-closure` 正规闭包 + `def.normal-extension` 正规扩张 + `def.splitting-field` 分裂域 → `cor.normal-closure-unique` 正规闭包的唯一性

若 $K=F$，则由极小性，正规闭包只能为 $F$。此时所选生成元已经在 $F$ 内，故相应的极小多项式均为一次式，空乘积则为 $1$。无论

> 续见 proofs/imp.normal-closure-unique.2.md
