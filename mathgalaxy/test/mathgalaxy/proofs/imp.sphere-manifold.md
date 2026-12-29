# 由两张欧氏图卡构造可数基
`imp.sphere-manifold` · 推出 · strong 边 · 根 `../`

`prop.sphere-atlas` 球面的球极图册 + `def.topological-manifold` 拓扑流形 + `prop.maximal-atlas` 极大图册 + `def.smooth-manifold` 光滑流形 + `thm.regular-level-set` 正则水平集定理 → `prop.sphere-manifold` 单位球面的流形结构

不同点可用不交欧氏球与球面的交分开。由 `prop.sphere-atlas`，两张开图卡覆盖全空间。每张卡拉回有理中心、正有理半径的开球基，零维时取单点基。两组基的并可数；任一开集中的点落在某张卡中，在该卡内可选包含此点且包含于原开集的基元。局部模型都是 $\mathbb R^n$，故满足 `def.topological-manifold`。

**光滑结构。** 由 `prop.sphere-atlas` 知两张图卡的转移映射光滑，故构成光滑图册；由 `prop.maximal-atlas` 生成唯一包含这两张图卡的极大光滑图册。按 `def.smooth-manifold`，这给出无边界的 $n$ 维光滑流形。

> 续见 proofs/imp.sphere-manifold.2.md
