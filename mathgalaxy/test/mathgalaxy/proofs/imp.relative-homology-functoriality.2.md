# 让链映射与棱柱算子下降到相对链
`imp.relative-homology-functoriality` · 推出 · strong 边 · 根 `../`

`def.relative-homology` 相对同调群 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `prop.relative-homology-functoriality` 相对同调的函子性

**同伦不变性。** `thm.homotopy-invariance` 给出链同伦 $P$，满足 $\partial P+P\partial=g_\#-f_\#$，且当 $\sigma$ 的像含于 $A$ 时，$P\sigma$ 中各单形的像含于 $F(A\times[0,1])\subseteq B$。所以 $P$ 把 $S_n(A)$ 送入 $S_{n+1}(B)$，下降为相对链上的链同伦。由 `prop.chain-homotopy-induced`，$f_*=g_*$。

> 续见 proofs/imp.relative-homology-functoriality.3.md
