# 用到闭集的距离函数分离
`imp.metric-pn` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `prop.metric-ball-basis` 度量开球基与分离性 + `prop.metric-continuity-equiv` 度量连续与拓扑连续 → `def.perfectly-normal-space` 完美正规空间

设 $(X,d)$ 是度量空间。它满足 $T_1$，因为对 $x\ne y$，以 $x$ 为中心、$d(x,y)/2$ 为半径的开球不含 $y$，所以每个单点集都闭。

对非空闭集 $F$，设 $d_F(x)=\inf_{y\in F}d(x,y)$。三角不等式给出 $d_F(x)\le d(x,x')+d_F(x')$，交换两点得 $|d_F(x)-d_F(x')|\le d(x,x')$，故 $d_F$ 连续。由闭性，$F$ 外每点都有与 $F$ 不交的开球，因而 $d_F$ 在该点严格为正。于是
$$F=\bigcap_{n\ge1}\{x:d_F(x)<1/n\}.$$
空集也可写成可数个空开集之交，故每个闭集都是 $G_\delta$ 集。

> 续见 proofs/imp.metric-pn.2.md
