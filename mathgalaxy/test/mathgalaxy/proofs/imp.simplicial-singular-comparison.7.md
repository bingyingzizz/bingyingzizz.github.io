# 对有限复形逐个加入单形，再比较相对链
`imp.simplicial-singular-comparison` · 推出 · strong 边 · 根 `../`

`lem.subdivision-realization` 重分实现同胚 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `prop.reduced-homology-properties` 约化同调的函子性 + `prop.simplex-chain-contraction` 单形的增广链复形可缩 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `thm.long-exact` 长正合列 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较

是同构。在两条`thm.long-exact`中取以末项同调为中心的五项，左右各两项的竖箭头均为同构，故`thm.five-lemma`推出中央竖箭头也是同构；再接`lem.small-chains`中的包含同构，即得所求。

> 续见 proofs/imp.simplicial-singular-comparison.8.md
