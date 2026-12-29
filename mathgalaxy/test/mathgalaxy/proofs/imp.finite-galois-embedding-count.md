# 嵌入计数与有限维性
`imp.finite-galois-embedding-count` · 推出 · strong 边 · 根 `../`

`thm.embedding-count-separable` 嵌入个数与可分性 + `cor.linear-full-rank` 秩与单满射判据 + `def.normal-extension` 正规扩张 + `def.galois-group` Galois 群 + `def.base-field-embedding` 固定基域的域嵌入 → `cor.finite-galois-embedding-count` 有限 Galois 扩张的嵌入即自同构

在嵌入计数定理中取目标域 $M=K$。正规性保证每个元素在 $F$ 上的极小多项式都在 $K$ 中分裂。因此由可分性，固定基域的嵌入共有 $[K:F]$ 个。

每个这样的映射 $\sigma$ 都是单射。它保持加法，并对 $c\in F$、$x\in K$ 满足 $\sigma(cx)=c\sigma(x)$，所以是 $F$-线性映射。由于定义域与值域是同一个有限维空间，由秩与单满射判据，$\sigma$ 也是满射，故为固定 $F$ 的自同构。反过来，每个这样的自同构显然都是所数的嵌入。
