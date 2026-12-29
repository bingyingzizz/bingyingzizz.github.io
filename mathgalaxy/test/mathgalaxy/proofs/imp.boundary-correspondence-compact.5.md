# 短像弧和 Jordan 小域控制边界极限，反射排除边界重合
`imp.boundary-correspondence-compact` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `cor.disk-half-plane` 圆盘与半平面的分式线性等价 + `thm.schwarz-reflection` Schwarz 反射原理 + `thm.identity` 唯一性定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.conformal-short-image-arcs` 共形映射下的短像弧 + `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域 → `thm.boundary-correspondence` 边界对应定理

**三、连续延拓。** 闭集 $\overline{g(D_{r_j})}$ 非空、紧且递降，直径趋零，交为单点。它就是 $z$ 从圆盘内趋于 $\xi$ 时 $g(z)$ 的极限。对每个圆周点都这样定义 $G$，内部取 $G=g$。对 $|\eta-\xi|<r_j$ 的闭圆盘内任一点 $\eta$，从内部逼近即知 $G(\eta)\in\overline{g(D_{r_j})}$，故 $G$ 在整个闭圆盘上连续

> 续见 proofs/imp.boundary-correspondence-compact.6.md
