# 构造 $\beta X$ 并验证泛性质
`imp.stone-cech` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.tychonoff-cube` 完全正则空间的方体嵌入判据 → `prop.chaus-reflective` 紧 Hausdorff 空间的反射

**泛性质。** 对任意连续映射 $f:X\to K$，令
$$\widehat f=e_K^{-1}\circ\beta f:\beta X\to K.$$
由自然性可知 $\widehat f\circ e_X=f$。这样的延拓唯一，因为到 Hausdorff 空间的两个连续映射的相等集闭

> 续见 proofs/imp.stone-cech.12.md
