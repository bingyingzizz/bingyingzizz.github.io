# 分圆多项式在合适整点的素因子模 n 余 1
`imp.primes-one-mod-n` · 推出 · strong 边 · 根 `../`

`lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.root-bound` 根的个数不超过次数 + `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶 + `thm.lagrange` Lagrange 定理 + `thm.fundamental-arithmetic` 算术基本定理 → `lem.primes-one-mod-n` 模 n 余 1 的素数有无穷多个

**素因子存在：** 方程 $\Phi_n(x)\in\{0,1,-1\}$ 只有有限多个解（`prop.root-bound`），故可取正整数 $t$ 充分大使 $|\Phi_n(tP)|>1$；记 $x=tP$，取素数 $q\mid\Phi_n(x)$。

**$q\nmid P$：** $P\mid x$，故 $\Phi_n(x)\equiv\Phi_n(0)=1\pmod P$；若 $q\mid P$ 则 $q\mid 1$，矛盾。于是 $q\nmid n$ 且 $q\notin S$。

**确定阶。** 由于 $q\nmid n$ 且 $q\mid\Phi_n(x)$，由 `prop.cyclotomic-reduction-roots`，$x$ 的剩余类在 $\mathbb F_q^\times$ 中的阶恰好为 $n$。

> 续见 proofs/imp.primes-one-mod-n.3.md
