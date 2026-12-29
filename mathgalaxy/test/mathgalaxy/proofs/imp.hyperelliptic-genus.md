# 逐点确定双层覆盖的分歧，检查无穷远处
`imp.hyperelliptic-genus` · 推出 · strong 边 · 根 `../`

`thm.riemann-hurwitz` Riemann–Hurwitz 公式 + `def.riemann-sphere` 扩充复平面与球极投影 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `ex.sphere` 球面 S² + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `ex.hyperelliptic-genus` 超椭圆曲线的亏格

**局部坐标。** 记右端为 $P(x)$。在 $P(x)\ne0$ 处，用平方映射的局部全纯逆取两支，$x$ 是局部坐标。在 $a_i$ 处 $P'(a_i)\ne0$，故 $P$ 在 $a_i$ 附近有局部全纯逆 $h$。映射 $y\mapsto(h(y^2),y)$ 与取第二坐标互逆，所以可用 $y$ 作坐标。取靶坐标 $P(x)$ 时投影为 $y\mapsto y^2$。这里非零复导数给出可逆实微分，`thm.inverse-function` 所得局部逆的微分复线性，故逆全纯。在两类图的交叠处，换图分别由 $x=h(y^2)$ 和 $y$ 的局部平方根表达式给出，因而

> 续见 proofs/imp.hyperelliptic-genus.2.md
