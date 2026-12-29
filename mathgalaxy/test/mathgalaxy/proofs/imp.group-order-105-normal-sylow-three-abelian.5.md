# 先证三阶正规子群在中心内，再证商群循环
`imp.group-order-105-normal-sylow-three-abelian` · 推出 · strong 边 · 根 `../`

`prop.normalizer-action` 正规化子对其子群的共轭作用 + `prop.cyclic-automorphisms` 有限循环群的自同构群 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `thm.lagrange` Lagrange 定理 + `cor.pq-cyclic` 两素数乘积阶群的循环性判据 + `lem.cyclic-central-quotient` 中心商循环则交换 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `ex.group-order-105-normal-sylow-three-abelian` 105 阶群与正规的 3 阶子群

**再看商群。** $|G/P|=35=5\cdot7$，且 $5\nmid 7-1$。由两素数乘积阶群的循环性判据，$G/P$ 循环。由于 $P$ 居中，中心商引理给出 $G$ 交换。

> 设 $|G|=105$ 且 $G$ 有一个 $3$ 阶正规子群 $P$。则 $G$ 是阿贝尔群。
