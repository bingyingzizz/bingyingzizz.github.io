# 把整体标架判据用于切丛
`imp.parallelizable-criterion` · 推出 · strong 边 · 根 `../`

`def.parallelizable-manifold` 可平行化流形 + `prop.bundle-section-frame` 整体标架判据 + `prop.volume-form-orientation` 体积与定向 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `prop.parallelizable-criterion` 可平行化的判据

**第 1 条。** $TM$ 的光滑截面就是光滑向量场。对 $E=TM$ 用 `prop.bundle-section-frame`，$TM$ 平凡当且仅当有 $n$ 个光滑向量场在每点构成切空间的基。

**第 2 条。** 零维流形总可定向。设 $n\ge1$，取第 1 条中的 $X_1,\ldots,X_n$，令 $\theta^1,\ldots,\theta^n$ 为逐点的对偶基。在图卡中，$X_j$ 的分量组成处处可逆的光滑矩阵，$\theta^i$ 的分量由它的逆矩阵给出，由 `lem.matrix-inverse-regularity`，因而光滑。$\theta^1\wedge\cdots\wedge\theta^n$ 在 $(X_1,\ldots,X_n)$ 上取值为 $1$，所以是处处非零的 $n$-形式。由 `prop.volume-form-orientation`，$M$ 可定向。

∎
