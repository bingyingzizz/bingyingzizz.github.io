# 让链映射与棱柱算子下降到相对链
`imp.relative-homology-functoriality` · 推出 · strong 边 · 根 `../`

`def.relative-homology` 相对同调群 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `prop.relative-homology-functoriality` 相对同调的函子性

**同构判据。** 在两条对的长正合列中，分别取以 $H_p(X,A)$ 与 $H_p(Y,B)$ 为中央项的五项，前一行是
$$H_p(A)\to H_p(X)\to H_p(X,A)\to H_{p-1}(A)\to H_{p-1}(X),$$
负次的群为零。由第一部分，$f$ 给出两行之间的交换图。由假设，除中央外的四个竖箭头都是同构。由 `thm.five-lemma`，中央箭头也是同构。
