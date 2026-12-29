# 像与原像给出互逆对应
`imp.subgroup-correspondence` · 推出 · strong 边 · 根 `../`

`prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.subgroup-test` 子群判据 + `def.normal-subgroup` 正规子群 + `def.preimage` 像与原像 → `thm.subgroup-correspondence` 子群对应定理

正规性：若 $H\trianglelefteq G$，因 $\pi$ 满，$\pi(g)\pi(H)\pi(g)^{-1}=\pi(gHg^{-1})=\pi(H)$。反之若 $\bar H\trianglelefteq G/N$，则对 $h\in\pi^{-1}(\bar H)$ 有 $\pi(ghg^{-1})\in\bar H$，故 $ghg^{-1}\in\pi^{-1}(\bar H)$。再把 $g$ 换成 $g^{-1}$ 即得反向包含，故原像正规。

> 设 $N\trianglelefteq G$，$\pi:G\to G/N$ 为自然同态，$\ker\pi=N$。则 $H\mapsto H/N=\pi(H)$ 是「含 $N$ 的 $G$ 的子群」到「$G/N$ 的子群」的双射，逆映射为 $\bar H\mapsto\pi^{-1}(\bar H)$；它保持包含关系，且 $H\trianglelefteq G$ 当且仅当 $H/N\trianglelefteq G/N$。
