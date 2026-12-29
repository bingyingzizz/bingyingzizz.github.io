# 把小链子复形对子空间的链取商
`imp.excision` · 推出 · strong 边 · 根 `../`

`lem.small-chains` 小链定理 + `def.relative-homology` 相对同调群 + `thm.long-exact` 长正合列 + `thm.five-lemma` 五引理 → `thm.excision` 切除定理

记 $B=S_*(U)+S_*(V)$。考虑包含映射所诱导的两步
$$S_*(U)/S_*(U\cap V)\longrightarrow B/S_*(V)\longrightarrow S_*(X)/S_*(V).$$

**第一步是链复形的同构。** 由 $B$ 的取法它满。像同时落在 $U$ 与 $V$ 中的奇异单形恰是 $U\cap V$ 中的奇异单形，而奇异单形是自由基，故 $S_*(U)\cap S_*(V)=S_*(U\cap V)$，映射单。

> 续见 proofs/imp.excision.2.md
