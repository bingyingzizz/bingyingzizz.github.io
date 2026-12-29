# 将正规化子作用用于整个群
`imp.inner-automorphism-quotient` · 推出 · strong 边 · 根 `../`

`prop.normalizer-action` 正规化子对其子群的共轭作用 + `prop.automorphism-group` 自同构群的复合与取逆 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `def.normal-subgroup` 正规子群 → `prop.inner-automorphism-quotient` 内自同构群与中心商

在正规化子对其子群的共轭作用中取 $H=G$。由自同构群的复合与取逆性质，目标是群。此时 $N_G(G)=G$，$C_G(G)=Z(G)$，每个 $c_g$ 都给出自同构，$c_{gh}=c_g\circ c_h$，而作用的像恰是 $\operatorname{Inn}(G)$，所以得到所述同构。

任取自同构 $\alpha$。由群同态保逆元，对每个 $x\in G$，
$$(\alpha c_g\alpha^{-1})(x)=\alpha(g)\,x\,\alpha(g)^{-1}=c_{\alpha(g)}(x).$$
因为 $\alpha$ 是双射，$\alpha(g)$ 遍历 $G$。所以共轭后仍得到全体内自同构，这就证明了正规性。
