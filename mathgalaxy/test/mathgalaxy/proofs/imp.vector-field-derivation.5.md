# 用截断的坐标函数读出分量，再逐点应用点导子刻画
`imp.vector-field-derivation` · 推出 · strong 边 · 根 `../`

`def.vector-field` 向量场 + `prop.tangent-bundle-smooth` 切丛的光滑结构 + `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画 + `thm.smooth-partition-unity` 光滑单位分解 + `prop.smooth-map-local-composition` 光滑映射的局部判据与复合 → `prop.vector-field-derivation` 光滑向量场与导子

**一一对应。** 设 $D$ 是 $C^\infty(M)$ 的导子。对每个 $p$，$f\mapsto(Df)(p)$ 是 $p$ 处的点导子，由 `prop.tangent-space-coordinates`，它来自唯一的切向量 $X_p\in T_pM$。这样得到的 $X$ 对每个 $f$ 满足 $Xf=Df$，而 $Df$ 光滑，由光滑判据，$X$ 是光滑向量场。若两个向量场对全体光滑函数的作用相同，则它们在每点给出同一个点导子，因而逐点相等，这就是唯一性。∎
