# 同时添根，再逐层取并
`imp.algebraic-closure-exists` · 推出 · strong 边 · 根 `../`

`thm.splitting-field-exists` 分裂域的存在性 + `thm.maximal-ideal-existence` 极大理想存在定理 + `prop.prime-ideal` 素理想与极大理想 + `thm.finite-extension-characterization` 有限扩张的刻画 + `prop.algebraic-transitivity` 代数扩张的传递性 + `prop.algebraically-closed-criteria` 代数闭域的多项式判据 → `thm.algebraic-closure-exists` 代数闭包的存在性

**取并。** 从 $F_0=K$ 开始反复作上述构造，令 $F_{n+1}=F_n'$。由 `prop.algebraic-transitivity`，每层都在 $K$ 上代数。将每一层与它在下一层中的像等同，所得各层递增，任意两个元素同属某层，因而可以在那一层中相加、相乘和对非零元取逆，故 $\Omega=\bigcup_{n\ge0}F_n$ 是域，且在 $K$ 上代数。任一非常数多项式的有限多个系数都在某层，除以首项系数后，下一层便含有它的

> 续见 proofs/imp.algebraic-closure-exists.6.md
