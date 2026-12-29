# 逐因子选取素数并用中国剩余定理拼接
`imp.finite-abelian-unit-quotient` · 推出 · strong 边 · 根 `../`

`prop.finite-abelian-cyclic-factors` 有限阿贝尔群的循环分解 + `lem.primes-one-mod-n` 模 n 余 1 的素数有无穷多个 + `thm.crt` 中国剩余定理（整数） + `thm.primitive-root-exists` 模素数有原根 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.zmodn-units` 剩余类环的单位群 → `prop.finite-abelian-unit-quotient` 有限阿贝尔群是剩余类环单位群的商

平凡群取 $N=1$。它不被任何素数的平方整除，按剩余类环的单位群判据，模一单位群为平凡群。否则由 `prop.finite-abelian-cyclic-factors`，写 $A\cong\prod_{i=1}^r\mathbb Z/n_i\mathbb Z$，其中 $n_i>1$。由 `lem.primes-one-mod-n`，可逐个选取 $p_i\equiv1\pmod{n_i}$ 的素数，每一步避开已经选出的有限多个素数。令 $N=\prod_i p_i$。

> 续见 proofs/imp.finite-abelian-unit-quotient.2.md
