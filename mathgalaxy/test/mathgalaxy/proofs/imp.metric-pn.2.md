# 用到闭集的距离函数分离
`imp.metric-pn` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.metric-continuity-equiv` 度量连续与拓扑连续 → `def.perfectly-normal-space` 完美正规空间

给定不交闭集 $A,B$。若 $A$ 为空，取 $U=\emptyset,V=X$；若 $B$ 为空则交换角色。若两者都非空，$d_A+d_B$ 处处严格为正，故 $f=d_A/(d_A+d_B)$ 连续，在 $A$ 上为零，在 $B$ 上为一。因此 $\{f<1/2\}$ 与 $\{f>1/2\}$ 是所求不交开邻域。故 $X$ 是正规空间，结合前一步便知它完美正规。

> 非空闭集是到该闭集的距离函数的零集，这给出度量空间的完美正规性。
