# 沿特征函数拉回真值，再把变量移入指数
`imp.set-power-object` · 推出 · strong 边 · 根 `../`

`prop.set-mono-epi` 集合范畴中的单态射与满态射 + `prop.set-top-ab-complete` Set、Top、Ab 的完备性 + `prop.currying` 函数的柯里化 + `prop.power-classifier-exponential` 幂对象与指数对象 → `prop.set-power-object` 集合范畴的子对象分类子与幂对象

取特征函数 $\chi_S:X\to\Omega$，在 $S$ 上取 $1$，其余处取 $0$。对函数 $h:T\to X$，等式 $\chi_S h=\mathrm{true}\circ {!_T}$（$!_T:T\to 1$ 是唯一映射）恰表示 $h$ 的值都在 $S$ 中。这时将陪域缩到 $S$ 就给出唯一分解，故该方块是拉回。反过来，用每个点 $1\to X$ 检验拉回条件可知，任何分类映射都必须恰在 $S$ 上取 $1$，因而只能是 $\chi_S$。沿 $u:Y\to X$ 取原像对应 $\chi_{u^{-1}(S)}=\chi_S\circ u$，故这一对应自然。

> 续见 proofs/imp.set-power-object.3.md
