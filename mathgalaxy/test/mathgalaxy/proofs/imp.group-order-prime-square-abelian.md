# 中心非平凡，中心商至多为素数阶
`imp.group-order-prime-square-abelian` · 推出 · strong 边 · 根 `../`

`cor.p-group-center` 非平凡有限 p 群的中心非平凡 + `lem.cyclic-central-quotient` 中心商循环则交换 + `thm.lagrange` Lagrange 定理 + `cor.prime-order-cyclic` 素数阶群的非单位元都是生成元 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.centralizer-subgroup` 中心化子是子群 → `cor.group-order-prime-square-abelian` 素数平方阶群是阿贝尔群

按 `def.p-group`，群阶为 $p^2$ 确实给出 $p$-群。记群的中心为 $Z=C_G(G)$。由中心化子的子群性质，$Z$ 是 $G$ 的子群。由有限 $p$-群的非平凡中心定理，$Z$ 不平凡。再由 Lagrange 定理知 $|Z|\in\{p,p^2\}$。若 $|Z|=p^2$，结论成立。若 $|Z|=p$，则 $Z$ 因共轭逐点固定而正规，由商群构造和 Lagrange 定理，$|G/Z|=[G:Z]=p$，由素数阶群判据知它是循环群；由中心商引理 $G$ 交换，这

> 续见 proofs/imp.group-order-prime-square-abelian.2.md
