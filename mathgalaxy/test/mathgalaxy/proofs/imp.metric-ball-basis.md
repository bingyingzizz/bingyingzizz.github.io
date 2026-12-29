# 用三角不等式缩小并分开开球
`imp.metric-ball-basis` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `def.first-countable` 第一可数空间 + `def.hausdorff` Hausdorff 空间 → `prop.metric-ball-basis` 度量开球基与分离性

开球覆盖空间，且 $y\in B(x,r)$ 时 $B(y,r-d(x,y))\subseteq B(x,r)$。若两球均含 $y$，取两个剩余半径的较小者便得含于交的球。故满足拓扑基判据，所得拓扑就是度量诱导的拓扑。

给定点 $y$ 的邻域 $U$，它包含某个含 $y$ 的开集，因而包含某个含 $y$ 的开球 $B(x,r)$。取 $n$ 使 $1/n\le r-d(x,y)$，则 $B(y,1/n)\subseteq B(x,r)\subseteq U$。故以 $y$ 为心、半径 $1/n$ 的开球构成可数局部基。

若两点距离为 $s>0$，则分别以两点为心的半径 $s/2$ 的开球由三角不等式互不相交。
