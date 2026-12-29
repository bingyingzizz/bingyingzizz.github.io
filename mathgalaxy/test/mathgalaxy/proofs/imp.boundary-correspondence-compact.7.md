# 短像弧和 Jordan 小域控制边界极限，反射排除边界重合
`imp.boundary-correspondence-compact` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `cor.disk-half-plane` 圆盘与半平面的分式线性等价 + `thm.schwarz-reflection` Schwarz 反射原理 + `thm.identity` 唯一性定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.conformal-short-image-arcs` 共形映射下的短像弧 + `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域 → `thm.boundary-correspondence` 边界对应定理

由内部逆映射连续，圆周点的像不可能落在 $\Omega$ 内。又由 Heine–Borel 定理，闭圆盘紧，故由 `prop.compact-hausdorff-closed-map`，其像闭，含稠密子集 $\Omega$ 且包含于 $\overline\Omega$。因此 $G$ 把圆周映满 $\Gamma$。

> 续见 proofs/imp.boundary-correspondence-compact.8.md
