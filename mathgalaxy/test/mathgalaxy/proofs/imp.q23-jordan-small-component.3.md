# 沿 Jordan 边界短连接，识别有界互补分量
`imp.q23-jordan-small-component` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `def.connected` 连通与连通分量 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域

由 `thm.jordan-curve`，记 $J_j$ 的有界互补分量为 $W_j$。它包含于以 $a_j$ 为心、半径 $\operatorname{diam}J_j$ 的闭圆盘，因为该圆盘外各点可沿外部路径到无穷远且避开 $J_j$。所以 $\operatorname{diam}W_j\le2\operatorname{diam}J_j\to0$。

> 续见 proofs/imp.q23-jordan-small-component.4.md
