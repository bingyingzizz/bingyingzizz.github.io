# 证明两个 Sylow 子群都正规再合并生成元
`imp.pq-cyclic` · 推出 · strong 边 · 根 `../`

`prop.group-order-pq-normal-sylow` pq 阶群的正规 Sylow 子群 + `thm.sylow` Sylow 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.sylow-existence` Sylow 子群的存在性 + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 → `cor.pq-cyclic` 两素数乘积阶群的循环性判据

由 Lagrange 定理，交集的阶同时整除 $p,q$，所以 $P\cap Q=\{e\}$。由素数阶群判据，取生成元 $a,b$ 分别生成 $P,Q$。交换子 $aba^{-1}b^{-1}$ 可以写成 $a(ba^{-1}b^{-1})$ 或 $(aba^{-1})b^{-1}$，由正规性它同时属于两个子群，故 $ab=ba$。

> 续见 proofs/imp.pq-cyclic.3.md
