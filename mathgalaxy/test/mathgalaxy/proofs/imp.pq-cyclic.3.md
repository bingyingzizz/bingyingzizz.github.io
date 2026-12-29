# 证明两个 Sylow 子群都正规再合并生成元
`imp.pq-cyclic` · 推出 · strong 边 · 根 `../`

`prop.group-order-pq-normal-sylow` pq 阶群的正规 Sylow 子群 + `thm.sylow` Sylow 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.sylow-existence` Sylow 子群的存在性 + `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 → `cor.pq-cyclic` 两素数乘积阶群的循环性判据

若 $(ab)^k=e$，则 $a^k=b^{-k}\in P\cap Q$，由 `prop.cyclic-model`，$p,q$ 都整除 $k$。写 $k=pu$，则 $q$ 整除 $pu$ 而不整除 $p$，由 `lem.euclid-prime-divisor`，$q$ 整除 $u$，所以 $pq$ 整除 $k$。又 $(ab)^{pq}=e$，所以 $ab$ 的阶是 $pq$，它生成整个群。

> 设 $p<q$ 是素数，$p\nmid q-1$。若 $|G|=pq$，则 $G$ 是循环群。
