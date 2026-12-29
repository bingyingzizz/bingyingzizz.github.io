# 逐点确定双层覆盖的分歧，检查无穷远处
`imp.hyperelliptic-genus` · 推出 · strong 边 · 根 `../`

`thm.riemann-hurwitz` Riemann–Hurwitz 公式 + `def.riemann-sphere` 扩充复平面与球极投影 + `prop.stereographic-homeomorphism` 球极投影是同胚 + `ex.sphere` 球面 S² + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.compact-hausdorff-closed-map` 紧空间到 Hausdorff 空间的闭映射 → `ex.hyperelliptic-genus` 超椭圆曲线的亏格

曲面局部道路连通，故每个连通分支开且闭，投影由局部模型可知是开映射，由 `prop.compact-hausdorff-closed-map` 它也是闭映射，每个分支的像既开又闭，必为整个球面。分支值 $a_1$ 上只有一个点，所以曲面连通。复平面上的非分支值各有两个原像，故次数为二。每个 $a_i$ 上有一个分歧指数为二的点，其他点的指数都是一，总分歧度为 $2g+2$。由 `prop.stereographic-homeomorphism`，靶空间与二维球面同胚。同胚及其逆诱导互逆的一阶同调映

> 续见 proofs/imp.hyperelliptic-genus.5.md
