# 对有限复形逐个加入单形，再比较相对链
`imp.simplicial-singular-comparison` · 推出 · strong 边 · 根 `../`

`lem.subdivision-realization` 重分实现同胚 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `prop.reduced-homology-properties` 约化同调的函子性 + `prop.simplex-chain-contraction` 单形的增广链复形可缩 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `thm.long-exact` 长正合列 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较

**链映射。** 固定全序。按递增顶点排列给出仿射奇异单形，删顶点与取面相容。不同全序给出的映射 $u,v$ 在按定向符号识别后链同伦：顶点上两者相同，取 $h=0$。对正维单形 $\sigma$，归纳已知 $(u-v)\sigma-h\partial\sigma$ 是支撑在 $|\sigma|$ 的闭链。该单形可缩，由 `prop.reduced-homology-properties`，正次奇异同调为零，故可在其中选取以它为边界的 $h\sigma$。线性延拓

> 续见 proofs/imp.simplicial-singular-comparison.2.md
