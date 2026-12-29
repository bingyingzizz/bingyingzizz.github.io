# 延拓底集上的恒等映射
`imp.chaus-quotient-of-free` · 推出 · strong 边 · 根 `../`

`prop.free-chaus-universal` 自由紧空间的延拓与生成 + `prop.chaus-quotient-equiv` 紧 Hausdorff 上商映射的四种说法 → `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商

令 $D$ 为 $S$ 的底集赋离散拓扑。恒等函数 $D\to S$ 是以 $D$ 为指标的点族，由 `prop.free-chaus-universal`，它唯一延拓为连续映射 $\beta D\to S$。延拓的像包含每个 $s\in S$，因为它在生成点 $s\in D$ 上的值就是 $s$。故这是紧 Hausdorff 空间之间的连续满射，由 `prop.chaus-quotient-equiv` 即为商映射。
