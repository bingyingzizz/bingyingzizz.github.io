# 验证子群与共轭封闭
`imp.group-hom-kernel-normal` · 推出 · strong 边 · 根 `../`

`def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `def.group-image` 群同态的像 + `prop.subgroup-test` 子群判据 + `def.normal-subgroup` 正规子群 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `lem.group-hom-kernel-normal` 群同态的核是正规子群

对 $a\in\ker\varphi$ 与 $g\in G$，有 $\varphi(g^{-1}ag)=\varphi(g)^{-1}\varphi(a)\varphi(g)=1$。所以对一切 $g$ 有 $g^{-1}(\ker\varphi)g\subseteq\ker\varphi$。把它用于 $g^{-1}$ 给出反向包含，所以 $g^{-1}(\ker\varphi)g=\ker\varphi$，核是正规的。 ∎
