# 把单参数子群合成，再确定离散核的秩
`imp.connected-abelian-lie-coordinates` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `thm.flow-local` 局部流 + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `cor.pid-fg-torsionfree-free` 主理想整环上有限生成无挠模自由 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.circle-group-quotient` 圆群的指数商表示 → `lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标

由 `cor.pid-fg-torsionfree-free`，$\Gamma$ 是有限秩自由阿贝尔群。其整数基张成 $W$，故秩至少为 $r$。令 $m=[\Gamma:\Lambda]$，将基中各向量乘以 $m$，所得向量在 $\Lambda\cong\mathbb Z^r$ 中仍整数线性无关。清分母可知它们也有理线性无关，故秩至多为 $r$。因此该整数基同时是实基。由 `prop.circle-group-quotient`，沿这组坐标逐个取 $t\mapsto e^{2\pi it}$，所得开满同态的核恰为 $\Gamma$，故 $W/\Gamma$ 同胚且同构于 

> 续见 proofs/imp.connected-abelian-lie-coordinates.6.md
