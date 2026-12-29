# 像与原像给出互逆对应
`imp.subgroup-correspondence` · 推出 · strong 边 · 根 `../`

`prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.subgroup-test` 子群判据 + `def.normal-subgroup` 正规子群 + `def.preimage` 像与原像 → `thm.subgroup-correspondence` 子群对应定理

由商群的构造，$\pi$ 是核为 $N$ 的满同态。对 $H\supseteq N$，$H/N=\pi(H)$ 是限制同态的像，故为子群。对商群的子群 $\bar H$，其原像含单位元；若 $x,y$ 在原像中，则 $\pi(xy^{-1})=\pi(x)\pi(y)^{-1}\in\bar H$，故由子群判据知原像也是子群，且 $\pi^{-1}(\bar H)$ 含 $\ker\pi=N$。由 $\pi$ 满得 $\pi(\pi^{-1}(\bar H))=\bar H$。若 $N\le H$ 且 

> 续见 proofs/imp.subgroup-correspondence.2.md
