# 把单参数子群合成，再确定离散核的秩
`imp.connected-abelian-lie-coordinates` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `thm.flow-local` 局部流 + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `cor.pid-fg-torsionfree-free` 主理想整环上有限生成无挠模自由 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标

**确定环面因子。** 令 $r=\dim W$。从 $\Gamma$ 中取 $W$ 的实基 $w_1,\ldots,w_r$，令 $\Lambda=\sum_i\mathbb Z w_i$。每个 $\Gamma/\Lambda$ 中的类都有代表落在闭平行多面体 $\sum_i[0,1]w_i$ 中，只须逐坐标减去整数部分。这个集合紧（`cor.heine-borel`），与闭离散子群的交既紧又离散，所以有限。由此 $\Lambda$ 在 $\Gamma$ 中指数有限，$\Gamma$ 有限生成

> 续见 proofs/imp.connected-abelian-lie-coordinates.5.md
