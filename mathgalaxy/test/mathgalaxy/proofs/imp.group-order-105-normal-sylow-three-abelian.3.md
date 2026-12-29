# 先证三阶正规子群在中心内，再证商群循环
`imp.group-order-105-normal-sylow-three-abelian` · 推出 · strong 边 · 根 `../`

`prop.normalizer-action` 正规化子对其子群的共轭作用 + `prop.cyclic-automorphisms` 有限循环群的自同构群 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `thm.lagrange` Lagrange 定理 + `cor.pq-cyclic` 两素数乘积阶群的循环性判据 + `lem.cyclic-central-quotient` 中心商循环则交换 + `prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `ex.group-order-105-normal-sylow-three-abelian` 105 阶群与正规的 3 阶子群

由商群构造，陪集乘法良定义，商群的阶就是相应的指数。又因为群同态的像是子群，上述嵌入把商群同构地映到自同构群的一个子群上。由 Lagrange 定理，$[G:C_G(P)]$ 既整除 $105$ 又整除 $2$，只能是一。故 $G=C_G(P)$，即每个群元素都与 

> 续见 proofs/imp.group-order-105-normal-sylow-three-abelian.4.md
