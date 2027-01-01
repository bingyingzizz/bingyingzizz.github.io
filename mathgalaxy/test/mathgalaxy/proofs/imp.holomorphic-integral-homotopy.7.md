# 在同伦参数网格中比较闭折线并抵消共边
`imp.holomorphic-integral-homotopy` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `thm.cauchy-goursat` Cauchy–Goursat 积分定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.evt` 最值定理 → `thm.holomorphic-integral-homotopy` 全纯积分的同伦不变性

**相邻折线。** 对 $0\le j,k<n$，四条线段依序连接 $p_{j,k},p_{j,k+1},p_{j+1,k+1},p_{j+1,k},p_{j,k}$ 得闭折线 $Q_{j,k}$，所有顶点均在凸圆盘 $D_{j,k}$ 内，故整条折线在圆盘内且 $\oint_{Q_{j,k}}f(z)\,\mathrm dz=0$。固定 $j$，把各 $k$ 对应的积分相加，内部竖线段按相反方向出

> 续见 proofs/imp.holomorphic-integral-homotopy.8.md
