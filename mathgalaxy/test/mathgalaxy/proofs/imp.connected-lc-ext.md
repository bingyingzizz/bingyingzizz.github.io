# 高次 Ext 只剩 $0,1$ 次 $\implies$ 连通时只剩 $1$ 次
`imp.connected-lc-ext` · 推出 · strong 边 · 根 `../`

`prop.connected-image-closure` 连通的像与闭包 + `thm.lc-ext-vanishing` 局部紧阿贝尔群高次 Ext 消失 + `prop.abtop-to-abcond` 拓扑阿贝尔群的凝聚态化 → `ex.connected-lc-ext` 连通局部紧群到离散群的 Ext 仅一次可能非零

局部紧阿贝尔群的高次 Ext 消失给出：$n \ne 0,1$ 时 $\operatorname{Ext}^{n}(M,N) = 0$。

在所取测试界内，两个群都是局部紧 Hausdorff 空间，在每点有界内的紧邻域。因此若一个子集沿每个紧测试映射的原像都开，限制到这些紧邻域并与其内部相交就知道该子集开。故由 `prop.abtop-to-abcond` 的全忠实性，$0$ 次的普通 $\operatorname{Hom}_{\mathbb Z}(M,N)$ 正是连续同态群。因 $M$ 连通，其连续像是含单位元的连通集，而 $N$ 离散，这个像只能是单位元单点。

所以只剩 $\operatorname{Ext}^{1}$ 可能非零。
