# 让群置换四个 Sylow 3 子群
`imp.order-132-permutation` · 推出 · strong 边 · 根 `../`

`prop.sylow-existence` Sylow 子群的存在性 + `thm.sylow` Sylow 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `prop.action-permutations` 群作用与置换表示 + `prop.symmetric-group-order` 对称群的阶 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `lem.group-hom-injective` 群同态的单射判据 → `prop.group-order-132-not-simple` 132 阶群不是单群

每个 Sylow $3$-子群另占两个非单位元，因此 $2n_3\le11$。又 $n_3>1$ 且 $n_3\equiv1\pmod3$，故 $n_3=4$。共轭作用置换这四个子群。若作用平凡，每个子群都会正规，与单性矛盾。于是由群作用与置换表示的对应，给出非平凡的置换表示 $G\to S_4$。核是正规子群且不等于 $G$，由单性只能平凡，由 `lem.group-hom-injective` 知该同态单射。但由 

> 续见 proofs/imp.order-132-permutation.3.md
