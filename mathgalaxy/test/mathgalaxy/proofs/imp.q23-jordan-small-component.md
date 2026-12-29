# 沿 Jordan 边界短连接，识别有界互补分量
`imp.q23-jordan-small-component` · 推出 · strong 边 · 根 `../`

`thm.jordan-curve` Jordan 曲线定理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 + `def.connected` 连通与连通分量 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `prop.jordan-small-arc-component` Jordan 区域中趋短弧切出的小域

两端点间距离 $|a_j-b_j|$ 不超过 $\operatorname{diam}A_j$，故趋于零。若 $a_j\ne b_j$，取 $\Gamma$ 上连接它们的较短参数圆弧的像。对 Jordan 参数化 $\gamma:S^1\to\Gamma$ 及其逆分别按实部和虚部应用 `thm.uniform-continuity-compact`，两者均一致连续；故两个端点的原像间较短圆周弧直径趋于零，其像直径也趋于零。与 $\overline{A_j}$ 相接，得到 Jordan 曲线 $J_j$：开弧内部无重合且不与 $\Gamma$ 相交，端点不同。若 $a_j=b_j$，则把公共端点添回 $A_j$ 得到 Jordan 曲线（闭区间两端识别为圆周，所得连续映射为单射，由紧 Hausdorff 情形的 

> 续见 proofs/imp.q23-jordan-small-component.2.md
