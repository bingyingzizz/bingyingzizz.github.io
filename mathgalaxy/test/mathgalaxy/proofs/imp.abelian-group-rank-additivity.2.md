# 有理化后应用秩与零化度定理
`imp.abelian-group-rank-additivity` · 推出 · strong 边 · 根 `../`

`def.abelian-group-rank` 阿贝尔群的秩 + `thm.module-localization-exact` 局部化是正合的 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.rank-nullity` 秩-零化度定理 + `prop.abelian-rationalization` 阿贝尔群的有理化 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `def.exact-sequence` 一般正合列 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 → `prop.abelian-group-rank-additivity` 秩的可加性

满射。于是 $T$ 的像是 $S^{-1}C$，$T$ 的核线性同构于 $S^{-1}A$。由 `prop.isomorphism-dimension`，$\dim\ker T=\dim S^{-1}A$。由 `thm.rank-nullity`，
$$\dim S^{-1}B=\dim\ker T+\dim\operatorname{im}T=\dim S^{-1}A+\dim S^{-1}C.$$
按 `def.abelian-group-rank`，这就是所求等式。

> 续见 proofs/imp.abelian-group-rank-additivity.3.md
