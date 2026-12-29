# 先缩小像，再用 Rouché 定理
`imp.holomorphic-disk-fixed-point` · 推出 · strong 边 · 根 `../`

`thm.rouche` Rouché 定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `thm.metric-compact-equiv` 紧的三个等价刻画 → `cor.holomorphic-disk-fixed-point` 全纯自映射的闭圆盘不动点

固定 $0<s<1$ 并取 $s<r<1$。在 $|z|=r$ 上有 $|sf(z)|\le s<r=|z|$。在这个圆周及其内部，$z$ 与 $-sf(z)$ 均全纯。由 Rouché 定理，$z-sf(z)$ 在圆内恰有一个零点（按重数计），记为 $z_s$，满足 $z_s=sf(z_s)$。闭圆盘内任何这样的解都满足 $|z_s|\le s<r$，故此解在整个闭圆盘内唯一。

令 $s_n=1-1/n$，$n\ge2$。由 `cor.heine-borel`，闭圆盘有界且闭，故紧；由度量空间中紧与列紧的等价性，$(z_{s_n})$ 有收敛到闭圆盘内某点 $z$ 的子列。沿该子列对等式 $z_{s_n}=s_n f(z_{s_n})$ 取极限，由连续性得 $z=f(z)$。
