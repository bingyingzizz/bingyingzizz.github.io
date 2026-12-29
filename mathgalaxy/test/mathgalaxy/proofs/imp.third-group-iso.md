# 对自然映射用第一同构定理
`imp.third-group-iso` · 推出 · strong 边 · 根 `../`

`thm.first-iso` 群的第一同构定理 + `prop.quotient-group-construction` 商群乘法与自然投影 + `def.normal-subgroup` 正规子群 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 → `thm.third-group-iso` 群的第三同构定理

因 $H$ 在 $G$ 中正规，限制共轭元到 $K$ 可知 $H$ 在 $K$ 中也正规。定义 $\theta:G/H\to G/K$ 为 $\theta(gH)=gK$。若 $gH=g'H$，则 $g^{-1}g'\in H\le K$，故 $gK=g'K$，因此 $\theta$ 良定义。由陪集乘法有 $\theta((gH)(hH))=ghK=(gK)(hK)$，而每个 $gK$ 都是 $gH$ 的像，故它是满同态。

$\theta(gH)$ 为单位元当且仅当 $g\in K$，所以 $\ker\theta=K/H$。核总是正规子群，故 $K/H\trianglelefteq G/H$；再用第一同构定理即得结论。 ∎

> 设 $H,K$ 都是群 $G$ 的正规子群且 $H\le K$。则 $K/H\trianglelefteq G/H$，且 $(G/H)/(K/H)\cong G/K$。
