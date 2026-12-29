# 逐点确定双层覆盖的分歧，检查无穷远处
`imp.hyperelliptic-genus` · 推出 · strong 边 · 根 `../`

`thm.riemann-hurwitz` Riemann–Hurwitz 公式 + `def.riemann-sphere` 扩充复平面与球极投影 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `ex.sphere` 球面 S² + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `ex.hyperelliptic-genus` 超椭圆曲线的亏格

**无穷远。** 用 $t=1/x$、$v=yt^{g+1}$ 粘合第二张方程
$$v^2=\prod_i(1-a_it).$$
在 $t=0$ 得 $v=\pm1$，两点都以 $t$ 为局部坐标。靶空间用 `def.riemann-sphere` 的两张坐标卡。两片按给定双全纯变换粘合，异纤维可由底空间分离，同一纤维的不同点都落在同一张仿射方程所在的豪斯多夫空间中，故也可分离，两片的可数基合给可数基。$|x|\le1$ 和 $|t|\le1$ 的原像各自在对应方程中闭且有界，由 `cor.heine-borel`，两紧集覆盖整个曲面。

> 续见 proofs/imp.hyperelliptic-genus.4.md
