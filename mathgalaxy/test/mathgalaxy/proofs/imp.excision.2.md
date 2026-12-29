# 把小链子复形对子空间的链取商
`imp.excision` · 推出 · strong 边 · 根 `../`

`lem.small-chains` 小链定理 + `def.relative-homology` 相对同调群 + `thm.long-exact` 长正合列 + `thm.five-lemma` 五引理 → `thm.excision` 切除定理

**第二步诱导同调同构。** 比较链复形的两条短正合列
$$0\to S_*(V)\to B\to B/S_*(V)\to0,\qquad 0\to S_*(V)\to S_*(X)\to S_*(X)/S_*(V)\to0.$$
第一列到第二列的映射在首项为恒等，在中项为包含。因 $U,V$ 的内部覆盖 $X$，由 `lem.small-chains`，中项的包含诱导同调同构。把链次数取负，由 `thm.long-exact` 及其自然性，得到两条长正合列之间的交换图。以末项的同调为中央项取五项，其余四个竖箭头都是同构，由 `thm.five-lemma`，中央箭头也是同构。

按 `def.relative-homology`，两步的复合就是空间对的包含所诱导的映射，第一种形式得证。

> 续见 proofs/imp.excision.3.md
