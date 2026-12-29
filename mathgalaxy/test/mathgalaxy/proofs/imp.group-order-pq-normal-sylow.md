# 用 Sylow 个数的整除与同余条件证明唯一性
`imp.group-order-pq-normal-sylow` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.sylow` Sylow 定理 → `prop.group-order-pq-normal-sylow` pq 阶群的正规 Sylow 子群

由 Sylow 子群的存在性，群阶的每个素因子都对应至少一个 Sylow 子群。设 $n_q$ 为 Sylow $q$-子群个数。由 Sylow 定理，$n_q$ 整除 $p$ 且 $n_q\equiv1\pmod q$。若 $n_q=p$，则 $q$ 整除 $p-1$，与 $0<p-1<q$ 矛盾。故 $n_q=1$。

唯一的 Sylow $q$-子群在共轭下不变，故正规；它的阶 $q$ 满足 $1<q<pq$，所以 $G$ 不是单群。

> 设 $p<q$ 是素数，$|G|=pq$。则 $G$ 的 Sylow $q$-子群唯一，因而正规；特别地 $G$ 不是单群。
