# 对有限复形逐个加入单形，再比较相对链
`imp.simplicial-singular-comparison` · 推出 · strong 边 · 根 `../`

`lem.subdivision-realization` 重分实现同胚 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `prop.reduced-homology-properties` 约化同调的函子性 + `prop.simplex-chain-contraction` 单形的增广链复形可缩 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `thm.long-exact` 长正合列 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较

**同调比较。** 按有限复形的单形数归纳。空复形显然。若 $K$ 是单个单形连同各面，由 `prop.simplex-chain-contraction`，它的单纯同调只有零次的 $\mathbb Z$，并由增广识别。其实现可缩，由 `prop.reduced-homology-properties`，奇异同调也只有零次的 $\mathbb Z$，同样由增广识别。比较映射把顶点送到点，保持增广，故为同构。

> 续见 proofs/imp.simplicial-singular-comparison.4.md
