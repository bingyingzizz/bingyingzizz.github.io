# 对有限复形逐个加入单形，再比较相对链
`imp.simplicial-singular-comparison` · 推出 · strong 边 · 根 `../`

`lem.subdivision-realization` 重分实现同胚 + `prop.chain-homotopy-induced` 链同伦与诱导映射 + `prop.reduced-homology-properties` 约化同调的函子性 + `prop.simplex-chain-contraction` 单形的增广链复形可缩 + `thm.homotopy-invariance` 同伦不变性 + `lem.small-chains` 小链定理 + `thm.long-exact` 长正合列 + `thm.long-exact-pair` 对的长正合列 + `thm.five-lemma` 五引理 → `thm.simplicial-singular-comparison` 单纯同调与奇异同调的比较

否则取极大单形及其各面为 $B$，只删该极大单形而保留其真面得到 $A$。两者及交集都比 $K$ 小。对 $D=A,B$，借 `lem.subdivision-realization` 识别一次重分的实现，在重分中令 $U_D$ 为对应 $D$ 中各面的重心坐标之和大于零的点集。二者开且覆盖。每点的正坐标对应一条面链，故只要链中有面属于 $D$，最小面即属于 $D$。于是 $U_A\cap U_B=U_{A\cap B}$。将不属于 $D$ 的坐标

> 续见 proofs/imp.simplicial-singular-comparison.5.md
