# 把单参数子群合成，再确定离散核的秩
`imp.connected-abelian-lie-coordinates` · 推出 · strong 边 · 根 `../`

`prop.left-invariant-fields` 左不变场的求值与括号 + `thm.flow-local` 局部流 + `thm.inverse-function` 逆映射定理 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `cor.pid-fg-torsionfree-free` 主理想整环上有限生成无挠模自由 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.circle-group-quotient` 圆群的指数商表示 + `prop.lie-local-diffeomorphism-covering` 局部微分同胚的 Lie 群同态是覆叠 → `lem.connected-abelian-lie-coordinates` 连通交换 Lie 群的坐标

**从切空间得到满同态。** 在单位元处取切空间的一组基 $v_1,\ldots,v_d$。由 `prop.left-invariant-fields`，各 $v_i$ 延拓为左不变向量场。由 `thm.flow-local`，过单位元的积分曲线 $\gamma_i$ 在某个 $(-\varepsilon,\varepsilon)$ 上存在且唯一。左平移把它变为过任意指定点的积分曲线，定义区间大小不变。在离端点不足 $\varepsilon/2$ 处重新起步，

> 续见 proofs/imp.connected-abelian-lie-coordinates.2.md
