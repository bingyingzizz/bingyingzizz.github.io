# 对满同态的核应用有限对应与第一同构定理
`imp.galois-quotient-realization` · 推出 · strong 边 · 根 `../`

`thm.galois-correspondence` Galois 基本定理 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `thm.first-iso` 群的第一同构定理 + `def.separable-extension` 可分扩张 + `def.galois-extension` Galois 扩张 → `prop.galois-quotient-realization` 有限 Galois 群的商与核的不动域

记 $G=\operatorname{Gal}(L/F)$，$H=\ker\pi$。群同态的核是正规子群，故 $H$ 是 $G$ 的正规子群。又因 $\pi$ 是满射，由群的第一同构定理得 $G/H\cong A$。由 `thm.galois-correspondence`，$\operatorname{Gal}(L/E)=H$，$E/F$ 有限正规，且限制给出 $\operatorname{Gal}(E/F)\cong G/H$。又因 $E$ 的元素也是 $L$ 的元素，在 $F$ 上都可分，故 $E/F$ 是 Galois 扩张。
