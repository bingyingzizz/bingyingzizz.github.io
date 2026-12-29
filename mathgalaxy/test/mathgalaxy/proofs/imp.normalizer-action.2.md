# 逐点固定的元素恰好构成作用的核
`imp.normalizer-action` · 推出 · strong 边 · 根 `../`

`prop.normalizer-maximal` 正规化子的最大性 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 + `prop.automorphism-group` 自同构群的复合与取逆 → `prop.normalizer-action` 正规化子对其子群的共轭作用

它的核由逐点固定 $H$ 的元素组成，也就是与每个 $h\in H$ 交换的元素。反过来，这样的元素自动正规化 $H$，故核恰为 $C_G(H)$。群同态的核是正规子群，所以 $C_G(H)$ 在 $N_G(H)$ 中正规。由群的第一同构定理，商群同构于该同态的像，再复合像到自同构群的包含映射即得单射。

> 设 $H\le G$。共轭作用给出群同态 $N_G(H)\to\operatorname{Aut}(H)$，其核为 $C_G(H)$。因此 $C_G(H)$ 是 $N_G(H)$ 的正规子群，且该同态诱导单射
$$N_G(H)/C_G(H)\hookrightarrow\operatorname{Aut}(H).$$
