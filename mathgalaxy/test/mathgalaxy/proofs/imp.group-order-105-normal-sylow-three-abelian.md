# 先证三阶正规子群在中心内，再证商群循环
`imp.group-order-105-normal-sylow-three-abelian` · 推出 · strong 边 · 根 `../`

`prop.normalizer-action` 正规化子对其子群的共轭作用 + `prop.cyclic-automorphisms` 有限循环群的自同构群 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `thm.lagrange` Lagrange 定理 + `cor.pq-cyclic` 两素数乘积阶群的循环性判据 + `lem.cyclic-central-quotient` 中心商循环则交换 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `ex.group-order-105-normal-sylow-three-abelian` 105 阶群与正规的 3 阶子群

**先看正规子群。** 因 $P$ 正规，每个群元素都保持 $P$，故$N_G(P)=G$。由正规化子的共轭作用，$G/C_G(P)$ 嵌入 $\operatorname{Aut}(P)$。由素数阶群判据，$P$ 是三阶循环群。由有限循环群的自同构群定理，其自同构群同构于模三单位群，只有 

> 续见 proofs/imp.group-order-105-normal-sylow-three-abelian.2.md
