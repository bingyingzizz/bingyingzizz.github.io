# 对有限复形逐个加入单形，再比较相对链
`imp.simplicial-singular-comparison` · 推出 · strong 边 · 根 `../`

`lem.subdivision-realization` 重分实现同胚 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `prop.reduced-homology-properties` 约化同调的函子性 + `prop.simplex-chain-contraction` 单形的增广链复形可缩 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `thm.long-exact` 长正合列 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较

单纯链有短正合列
$$0\to C_*(A\cap B)\to C_*(A)\oplus C_*(B)\to C_*(K)\to0,$$
箭头分别为带负号的对角与求和，正合性逐基可见。它由上述仿射链映射映到开覆盖的小链短正合列，末项为 $S_*(U_A)+S_*(U_B)$，因为每个原单形都在 $A$ 或 $B$ 中。两行连接映射均由提升取边界给出，故长正合列交换。由归纳假设，又由 `thm.homotopy-invariance` 与上述形变收缩，前两项的同调比较都

> 续见 proofs/imp.simplicial-singular-comparison.7.md
