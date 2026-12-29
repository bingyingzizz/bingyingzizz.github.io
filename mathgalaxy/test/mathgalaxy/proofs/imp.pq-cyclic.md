# 证明两个 Sylow 子群都正规再合并生成元
`imp.pq-cyclic` · 推出 · strong 边 · 根 `../`

`prop.group-order-pq-normal-sylow` pq 阶群的正规 Sylow 子群 + `thm.sylow` Sylow 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.sylow-existence` Sylow 子群的存在性 + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 → `cor.pq-cyclic` 两素数乘积阶群的循环性判据

由两素数乘积阶群的正规性判据，Sylow $q$-子群 $Q$ 正规。由 Sylow 子群的存在性，可取 Sylow $p$-子群。由 Sylow 定理，$n_p$ 整除 $q$ 且模 $p$ 余一。若 $n_p=q$，就有 $p\mid q-1$，故 $n_p=1$，Sylow $p$-子群 $P$ 也正规。

> 续见 proofs/imp.pq-cyclic.2.md
