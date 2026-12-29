# 闭开集限制到连通子集与双原点反例
`imp.total-separation` · 推出 · strong 边 · 根 `../`

`def.clopen` 闭开集 + `def.totally-disconnected` 完全不连通空间 + `def.chaus` 紧 Hausdorff 空间范畴 + `prop.connected-clopen` 连通性的闭开集判据 + `prop.component-clopen` 连通分量是闭开邻域之交 + `prop.quotient-continuity` 商拓扑的开集与映射判据 + `prop.connected-image-closure` 连通的像与闭包 + `prop.compact-basic-operations` 紧性的基本操作 → `prop.total-separation` 全分离与全不连通

**反例。** 取两份互不相交的有理数直线，开集由两份上的相对开集组成。将对应的非零点粘合，保留两个原点，赋予商拓扑。按坐标投影到 $\mathbb Q$ 连续，因为与商映射复合后在两个开副本上都是恒等映射。有理数中任意两异点之间都有无理数，以它为界的两个相对开半轴分离这两点。因此每个非空连通子集的投影都是单点。非零纤维只有一点，零纤维也是离散的，因为每个副本在商中的像的原像

> 续见 proofs/imp.total-separation.3.md
