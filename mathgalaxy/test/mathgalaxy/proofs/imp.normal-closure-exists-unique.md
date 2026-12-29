# 在原扩张上添齐生成元的全部共轭根
`imp.normal-closure-exists-unique` · 推出 · strong 边 · 根 `../`

`thm.finite-extension-characterization` 有限扩张的刻画 + `thm.splitting-field-exists` 分裂域的存在性 + `thm.normal-splitting` 有限正规扩张的分裂域刻画 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-extension` 正规扩张 + `def.normal-closure` 正规闭包 + `def.splitting-field` 分裂域 → `thm.normal-closure-exists-unique` 正规闭包的存在性

由 `thm.finite-extension-characterization`，可取有限多个代数生成元。由求值核判据，各生成元的极小多项式 $m_i$ 不可约。由 `thm.splitting-field-exists`，乘积 $f=\prod_i m_i$ 在 $K$ 上有分裂域。

> 续见 proofs/imp.normal-closure-exists-unique.2.md
