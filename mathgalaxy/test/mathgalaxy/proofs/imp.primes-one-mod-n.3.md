# 分圆多项式在合适整点的素因子模 n 余 1
`imp.primes-one-mod-n` · 推出 · strong 边 · 根 `../`

`lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.root-bound` 根的个数不超过次数 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.lagrange` Lagrange 定理 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.primes-one-mod-n` 模 n 余 1 的素数有无穷多个

由 `thm.lagrange`，$n$ 整除 $|\mathbb F_q^{\times}|=q-1$，即 $q\equiv1\pmod n$。$q\notin S$，而 $S$ 任意，所以这样的素数有无穷多个。∎
