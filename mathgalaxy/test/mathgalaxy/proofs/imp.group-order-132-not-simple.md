# 按元素的阶计数，迫使 Sylow 2 子群唯一
`imp.group-order-132-not-simple` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.sylow` Sylow 定理 + `thm.lagrange` Lagrange 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 → `prop.group-order-132-not-simple` 132 阶群不是单群

由 Sylow 子群的存在性，群阶的每个素因子都对应至少一个 Sylow 子群。反设 $G$ 单，对 $p=2,3,11$，记 Sylow $p$-子群数为 $n_p$。由于这些子群都非平凡且真，$n_p>1$。由 Sylow 定理，$n_{11}\mid12$ 且 $n_{11}\equiv1\pmod{11}$，故 $n_{11}=12$。又 $n_3\equiv1\pmod3$，故 $n_3\ge4$。由素数阶群判据，每个非单位元生成它所在的素数阶子群，所以两个不同的同一素数阶子群只交于单位元，因而恰有 $120$ 个 $11$ 阶元素和 $2n_3$ 个 $3$ 阶元素。于是 $120+2n_3+1\le132$，结合同余式得 

> 续见 proofs/imp.group-order-132-not-simple.2.md
