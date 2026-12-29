# 逐因子选取素数并用中国剩余定理拼接
`imp.finite-abelian-unit-quotient` · 推出 · strong 边 · 根 `../`

`prop.finite-abelian-cyclic-factors` 有限阿贝尔群的循环分解 + `lem.primes-one-mod-n` 模 n 余 1 的素数有无穷多个 + `thm.crt` 中国剩余定理（整数） + `thm.primitive-root-exists` 模素数有原根 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.zmodn-units` 剩余类环的单位群 → `prop.finite-abelian-unit-quotient` 有限阿贝尔群是剩余类环单位群的商

由 `thm.crt` 得剩余类环的直积分解。直积中的元素可逆恰好等价于各坐标可逆，因为逆元可逐坐标取，故
$$(\mathbb Z/N\mathbb Z)^\times\cong\prod_i(\mathbb Z/p_i\mathbb Z)^\times.$$
由 `thm.primitive-root-exists`，第 $i$ 个单位群有阶为 $p_i-1$ 的生成元 $g_i$。按 `prop.cyclic-model`，$g_i^k$ 的指数由该元素唯一确定到模 $p_i-1$。因 $n_i\mid p_i-1$，映射 $g_i^k\mapsto[k]_{n_i}$ 良定义，指数相加给出同态，且 $g_i$ 映至生成元 $[1]_{n_i}$。取这些满同态的直积便得结

> 续见 proofs/imp.finite-abelian-unit-quotient.3.md
