# 短像弧和 Jordan 小域控制边界极限，反射排除边界重合
`imp.boundary-correspondence-compact` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `cor.disk-half-plane` 圆盘与半平面的分式线性等价 + `thm.schwarz-reflection` Schwarz 反射原理 + `thm.identity` 唯一性定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.conformal-short-image-arcs` 共形映射下的短像弧 + `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域 → `thm.boundary-correspondence` 边界对应定理

**一、短像弧。** 固定 $\xi\in\partial\mathbb D$，令 $C_r=\mathbb D\cap\{|z-\xi|=r\}$、$D_r=\mathbb D\cap B(\xi,r)$，其中 $0<r<1$。由 `prop.conformal-short-image-arcs`，存在严格递降 $r_j\to0$，使 $A_j=g(C_{r_j})$ 长度趋于零且两端有边界极限（允许重合），其直径也趋于零。

> 续见 proofs/imp.boundary-correspondence-compact.3.md
