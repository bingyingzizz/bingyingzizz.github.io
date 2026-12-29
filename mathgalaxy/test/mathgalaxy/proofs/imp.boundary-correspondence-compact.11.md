# 短像弧和 Jordan 小域控制边界极限，反射排除边界重合
`imp.boundary-correspondence-compact` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `cor.disk-half-plane` 圆盘与半平面的分式线性等价 + `thm.schwarz-reflection` Schwarz 反射原理 + `thm.identity` 唯一性定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.conformal-short-image-arcs` 共形映射下的短像弧 + `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域 → `thm.boundary-correspondence` 边界对应定理

所以 $G$ 是闭圆盘到 $\overline\Omega$ 的连续双射。由 `prop.homeomorphism-criteria`，$G$ 是同胚，故 $G^{-1}$ 连续。这就是 $f$ 的所求延拓。
