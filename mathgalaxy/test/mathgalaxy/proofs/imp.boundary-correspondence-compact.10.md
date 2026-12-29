# 短像弧和 Jordan 小域控制边界极限，反射排除边界重合
`imp.boundary-correspondence-compact` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `cor.disk-half-plane` 圆盘与半平面的分式线性等价 + `thm.schwarz-reflection` Schwarz 反射原理 + `thm.identity` 唯一性定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 + `prop.homeomorphism-criteria` 连续双射的同胚判据 + `prop.conformal-short-image-arcs` 共形映射下的短像弧 + `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域 → `thm.boundary-correspondence` 边界对应定理

由 `cor.disk-half-plane`，上半平面到圆盘的分式线性变换把实轴连同无穷远点映满单位圆周，故可取实轴上的某个开区间映到这段弧内。$g-p$ 与此映射的复合在该区间连续取零，由 Schwarz 反射原理可全纯延拓过区间。由恒等定理它在邻域恒为零，与 $g$ 单射矛盾。

> 续见 proofs/imp.boundary-correspondence-compact.11.md
