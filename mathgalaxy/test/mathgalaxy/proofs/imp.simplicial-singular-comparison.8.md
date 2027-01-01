# 对有限复形逐个加入单形，再比较相对链
`imp.simplicial-singular-comparison` · 推出 · strong 边 · 根 `../`

`lem.subdivision-realization` 重分实现同胚 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `prop.reduced-homology-properties` 约化同调的函子性 + `prop.simplex-chain-contraction` 单形的增广链复形可缩 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `thm.long-exact` 长正合列 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较

**相对版本。** 对任意子复形 $A$ 取限制的顶点序。比较映射与含入逐链交换，故给出从单纯链短正合列
$$0\to C_*(A)\to C_*(K)\to C_*(K)/C_*(A)\to0$$
到奇异链对应短正合列的映射。由 `thm.long-exact-pair` 和单纯链的长正合列，以相对项为中央项应用五引理，另外四项已由绝对版本得到同构。零次以下各群取零，且顶点都送到系数一的点，故也保持增广。
