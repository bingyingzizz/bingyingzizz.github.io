# 用截断的坐标函数读出分量，再逐点应用点导子刻画
`imp.vector-field-derivation` · 推出 · strong 边 · 根 `../`

`def.vector-field` 向量场 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.smooth-map-local-composition` 光滑映射的局部判据与复合 → `prop.vector-field-derivation` 光滑向量场与导子

**光滑判据。** 由 `prop.tangent-bundle-smooth`，切丛的坐标由底点的坐标和切向量的分量组成。所以在一张卡中，$X:M\to TM$ 的局部表示是 $x\mapsto(x,X^1(x),\ldots,X^n(x))$。它光滑当且仅当各个 $X^i$ 光滑，而由 `prop.smooth-map-local-composition`，映射的光滑性只须在一个覆盖图册中检验，故前两条等价。

> 续见 proofs/imp.vector-field-derivation.2.md
