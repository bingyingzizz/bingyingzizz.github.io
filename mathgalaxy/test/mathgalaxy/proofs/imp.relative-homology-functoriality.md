# 让链映射与棱柱算子下降到相对链
`imp.relative-homology-functoriality` · 推出 · strong 边 · 根 `../`

`def.relative-homology` 相对同调群 + `prop.singular-chain-functor` 奇异链与同调的函子性 + `thm.homotopy-invariance` 同伦不变性 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `prop.relative-homology-functoriality` 相对同调的函子性

**诱导同态。** 由 `prop.singular-chain-functor`，$f_\#$ 是链映射。因 $f(A)\subseteq B$，它把 $S_*(A)$ 送入 $S_*(B)$，故按 `def.relative-homology` 下降为相对链复形之间的链映射，并在同调上给出 $f_*[c]=[f_\#c]$。恒等与复合在链上已经保持。包含与取商诱导的映射所成的方块在链上交换。对连接同态，取代表相对闭链的 $c$，由 `thm.long-exact-pair` 的公式，
$$\partial_*f_*[c]=[\partial f_\#c]=[f_\#\partial c]=(f|_A)_*\partial_*[c].$$

> 续见 proofs/imp.relative-homology-functoriality.2.md
