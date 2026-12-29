# 同时添根，再逐层取并
`imp.algebraic-closure-exists` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.prime-ideal` 素理想与极大理想 + `thm.finite-extension-characterization` 有限扩张的刻画 + `prop.algebraic-transitivity` 代数扩张的传递性 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 → `thm.algebraic-closure-exists` 代数闭包的存在性

**同时添根。** 对域 $F$ 上每个首一非常数多项式 $f$ 引入一个变量 $X_f$。令 $R=F[X_f:f]$。这里每个多项式只涉及有限多个变量，两个多项式的和与积都可以在含有它们全部变量的有限元多项式环内计算。令 $I$ 为所有 $f(X_f)$ 生成的理想。若 $1\in I$，便有有限表达式 $1=\sum_{i=1}^m h_i f_i(X_{f_i})$。由 `thm.splitting-field-exists`，可在 $f_1\cdots f_m$ 的分裂域中为每个不同的 $f_i$ 

> 续见 proofs/imp.algebraic-closure-exists.2.md
