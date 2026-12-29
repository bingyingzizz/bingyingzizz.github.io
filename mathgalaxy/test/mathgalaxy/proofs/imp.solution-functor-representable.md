# 利用求值同态的商分解
`imp.solution-functor-representable` · 推出 · strong 边 · 根 `../`

`def.polynomial-ring-over-ring` 交换环上的多项式环 + `prop.quotient-ralgebra-universal` 商代数的良定义与泛性质 + `def.representable` 表示函子 → `prop.solution-functor-representable` 解集函子可表示

同态保持系数与加法、乘法，因此把解送到解，逐坐标作用显然保持恒等与复合。把一元多项式环的构造迭代 $n$ 次得到 $P$。任给 $a\in A^n$，依次把 $t_i$ 送到 $a_i$，每步都将已确定的系数像与 $a_i$ 的相应幂相乘再求和，得到唯一的求值同态 $P\to A$，它在单项式上的值由各 $a_i$ 及标量决定，结合律和交换律保证按单项式求值与乘法相容。由商代数的泛性质，该保幺同态经到 $P/I$ 的商映射唯一分解当且仅当其核包含 $I$，即所有 $f_i(a)$ 都为零。诱导同态把 $1+I$ 送到 $1_A$，仍然保幺。于是 $\operatorname{Hom}(P/I,A)\cong S(A)$。与任意代数同态后合成正好逐坐标作用于解，故双射自然

> 续见 proofs/imp.solution-functor-representable.2.md
