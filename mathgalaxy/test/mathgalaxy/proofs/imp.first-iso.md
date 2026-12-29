# 通过核的商群分解
`imp.first-iso` · 推出 · strong 边 · 根 `../`

`def.group-kernel` 群同态的核 + `def.group-image` 群同态的像 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.quotient-group-universal` 商群的泛性质 + `lem.group-hom-injective` 群同态的单射判据 + `prop.coset-partition` 左右陪集的划分与对应 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 → `thm.first-iso` 群的第一同构定理

令群同态的核为 $K=\ker\varphi$。由 `lem.group-hom-kernel-normal`，$K$ 正规且群同态的像是子群。把陪域限制为像，由 `prop.quotient-group-universal` 得唯一同态 $\bar\varphi:G/K\to\operatorname{im}\varphi$，满足 $\bar\varphi(gK)=\varphi(g)$。它满射，且 $\bar\varphi(gK)=e$ 当且仅当 $g\in K$，即 $gK=K$。由 `lem.group-hom-injective` 它也单射，故为同构。

> 续见 proofs/imp.first-iso.2.md
