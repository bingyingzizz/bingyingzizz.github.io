# 固定每个根延拓嵌入，再依次添入各塔的生成元
`imp.radical-common-tower` · 推出 · strong 边 · 根 `../`

`def.solvable-by-radicals` 多项式的根式可解性 + `def.radical-expression` 可用根式表示的代数元 + `def.radical-tower` 根式塔 + `def.radical-step` 根式步 + `def.splitting-field` 分裂域 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.adjoin-root` 添入一个根的次数上界 + `lem.isomorphism-extension` 同构延拓 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.radical-common-tower` 各根的根式塔可以合并

后的域上。有限步后得到 $T$ 的嵌入，仍固定 $a$。由分裂域的定义，$f$ 在 $K$ 中是常数与有限个一次因子的乘积，因而只有有限多个不同的根。对其余根重复这一过程，扩大环境域时保留已嵌入的各塔。

> 续见 proofs/imp.radical-common-tower.5.md
