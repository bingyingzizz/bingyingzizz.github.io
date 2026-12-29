# 同时添根，再逐层取并
`imp.algebraic-closure-exists` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.prime-ideal` 素理想与极大理想 + `thm.finite-extension-characterization` 有限扩张的刻画 + `prop.algebraic-transitivity` 代数扩张的传递性 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 → `thm.algebraic-closure-exists` 代数闭包的存在性

由 `thm.maximal-ideal-existence` 取包含 $I$ 的极大理想 $\mathfrak m$。由 `prop.prime-ideal`，$F'=R/\mathfrak m$ 是域，非零常数都可逆，不可能属于真理想 $\mathfrak m$，故 $F$ 嵌入其中。每个 $X_f$ 的像都是 $f$ 的根。任取商环中的元素，选一个多项式代表。它只涉及有限多个变量，故该元素属于对应变量的像生成的子域。各变量的像都在 $F$ 上代数，由 `thm.finite-extension-characterization`

> 续见 proofs/imp.algebraic-closure-exists.4.md
