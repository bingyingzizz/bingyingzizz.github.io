# 用差向量定义距离，再由原点距离恢复范数
`imp.fa-norm-metric` · 推出 · strong 边 · 根 `../`

`def.norm` 范数 + `def.metric-space` 距离空间 + `def.convex-set` 凸集 → `prop.norm-induces-metric` 范数诱导的距离

正定性给出 $d(x,y)=0\iff x=y$。因 $\|-v\|=\|v\|$，距离对称。将 $x-z=(x-y)+(y-z)$ 代入范数三角不等式得到距离三角不等式。平移不改变差，数乘则使差的范数乘以标量的模。

对任意 $t\in[0,1]$，
$$\|(1-t)u+tv-x\|\le(1-t)\|u-x\|+t\|v-x\|.$$
若两点到 $x$ 的距离都小于 $r$，右端也小于 $r$。把严格不等式改为不超过 $r$，就得到闭球的情形。这正是凸性的两点条件。

> 续见 proofs/imp.fa-norm-metric.2.md
