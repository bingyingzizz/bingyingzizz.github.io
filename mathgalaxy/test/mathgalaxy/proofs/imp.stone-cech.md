# 构造 $\beta X$ 并验证泛性质
`imp.stone-cech` · 推出 · strong 边 · 根 `../`

`def.chaus` 紧 Hausdorff 空间范畴 + `thm.tykhonov` Tychonoff 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `lem.urysohn` Урысон 引理 + `prop.product-continuity` 积拓扑的坐标判据 + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.tychonoff-cube` 完全正则空间的方体嵌入判据 → `prop.chaus-reflective` 紧 Hausdorff 空间的反射

**构造。** 记 $Q_X=[0,1]^{C(X,[0,1])}$，定义
$$e_X:X\to Q_X,\qquad e_X(x)=(g(x))_{g\in C(X,[0,1])},\qquad \beta X=\overline{e_X(X)}.$$
各坐标连续，故由 `prop.product-continuity`，$e_X$ 连续。由 Hei

> 续见 proofs/imp.stone-cech.2.md
