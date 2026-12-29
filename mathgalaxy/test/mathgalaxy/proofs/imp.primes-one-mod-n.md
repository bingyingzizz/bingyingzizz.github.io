# 分圆多项式在合适整点的素因子模 n 余 1
`imp.primes-one-mod-n` · 推出 · strong 边 · 根 `../`

`lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.root-bound` 根的个数不超过次数 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.lagrange` Lagrange 定理 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.primes-one-mod-n` 模 n 余 1 的素数有无穷多个

下文对大于 $1$ 的整数取素因子均用 `thm.fundamental-arithmetic`。任给有限素数集 $S$，只需找出一个不在 $S$ 中的素数 $q\equiv1\pmod n$。

$n=1$ 时，取 $S$ 中素数之积（空积为 $1$）加 $1$ 的任一素因子即可。

设 $n\ge2$，令 $P=n\prod_{p\in S}p$（空积为 $1$）。由 `lem.cyclotomic-factorization`，$\Phi_n$ 首一、非常数、整系数。**$\Phi_n(0)=1$：** $\Phi_1(0)=-1$；在 $x^n-1=\prod_{d\mid n}\Phi_d(x)$ 中取 $x=0$，左边为 $-1$，对 $n\ge2$ 归纳，真因子 $d>1$ 的 $\Phi_d(0)$ 都是 $1$，故 $\Phi_n(0)=1$。

> 续见 proofs/imp.primes-one-mod-n.2.md
