# 构造 $\beta X$ 并验证泛性质
`imp.stone-cech` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.tychonoff-cube` 完全正则空间的方体嵌入判据 → `prop.chaus-reflective` 紧 Hausdorff 空间的反射

**函子性。** 对连续映射 $f:X\to Y$，定义连续映射
$$Q_f:Q_X\to Q_Y,\qquad (Q_f(u))_g=u_{g\circ f}\quad(g\in C(Y,[0,1])).$$
因 $Q_f e_X=e_Y f$，连续性给出 $Q_f(\beta X)\subseteq\beta Y$，记限制为 $\beta f$。

> 续见 proofs/imp.stone-cech.5.md
