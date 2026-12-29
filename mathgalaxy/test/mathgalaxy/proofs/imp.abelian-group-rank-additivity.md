# 有理化后应用秩与零化度定理
`imp.abelian-group-rank-additivity` · 推出 · strong 边 · 根 `../`

`def.abelian-group-rank` 阿贝尔群的秩 + `thm.module-localization-exact` 局部化是正合的 + `prop.isomorphism-dimension` 同构的维数判据 + `thm.rank-nullity` 秩-零化度定理 + `prop.abelian-rationalization` 阿贝尔群的有理化 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `def.exact-sequence` 一般正合列 + `prop.quotient-group-construction` 商群乘法与自然投影 + `prop.kernel-image-vs` 线性映射的核、像与单满射判据 → `prop.abelian-group-rank-additivity` 秩的可加性

记 $S=\mathbb Z\setminus\{0\}$。由阿贝尔群与整数模的对应，原列是整数模的短正合列。由 `thm.module-localization-exact` 分别在三处取局部化，零模的局部化仍为零。由阿贝尔群的有理化，
$$0\to S^{-1}A\to S^{-1}B\xrightarrow{T}S^{-1}C\to0$$
是有理向量空间的正合列。正合性说明从 $S^{-1}A$ 出发的箭头的核为零，由线性映射的单射判据，它是单射。由右端正合性，$T$ 

> 续见 proofs/imp.abelian-group-rank-additivity.2.md
