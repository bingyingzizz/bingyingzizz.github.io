# 同时添根，再逐层取并
`imp.algebraic-closure-exists` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.prime-ideal` 素理想与极大理想 + `thm.finite-extension-characterization` 有限扩张的刻画 + `prop.algebraic-transitivity` 代数扩张的传递性 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 → `thm.algebraic-closure-exists` 代数闭包的存在性

选一个根。把对应变量送到所选根，其他变量送到零，等式变为 $1=0$，矛盾。

> 续见 proofs/imp.algebraic-closure-exists.3.md
