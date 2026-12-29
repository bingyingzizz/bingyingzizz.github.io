# 让群置换四个 Sylow 3 子群
`imp.order-132-permutation` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.sylow` Sylow 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `prop.action-permutations` 群作用与置换表示 + `prop.symmetric-group-order` 对称群的阶 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `lem.group-hom-injective` 群同态的单射判据 → `prop.group-order-132-not-simple` 132 阶群不是单群

由 Sylow 子群的存在性，群阶的每个素因子都对应至少一个 Sylow 子群。反设 $G$ 是单群。Sylow 定理给出 $n_{11}\mid12$ 且 $n_{11}\equiv1\pmod{11}$。因唯一时会有非平凡真正规子群，故 $n_{11}=12$。由素数阶群判据，这些子群除单位元外互不相交，已经用去 $120$ 个非单位元。

> 续见 proofs/imp.order-132-permutation.2.md
