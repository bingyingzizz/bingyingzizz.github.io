# 先确定一个顶点和它的邻点的像
`imp.dihedral-normal-form` · 推出 · strong 边 · 根 `../`

`def.dihedral-group` 二面体群 + `prop.semidirect-construction` 半直积的群结构与内分解 + `prop.group-presentation` 群展示的泛性质 + `prop.group-basic` 群的基本性质 → `prop.dihedral-normal-form` 二面体群的正规形

保持顶点集的平面等距双射对复合和取逆封闭，且含恒等变换，故构成群。顶点编号按模 $n$ 计算，$r(j)=j+1$，$s(j)=-j$，所以所列关系在顶点上成立。保持正多边形的等距变换置换各顶点，也就固定了到各顶点等距的唯一一点，即中心。给定顶点 $0$ 的像 $k$ 后，顶点 $1$ 只能映到相邻点 $k+1$ 或 $k-1$。中心与两个相邻顶点不共线，而三个不共线点的像唯一确定平面等距变换。事实上，若两个不同的点到这三个像点的距离分别相同，则三个像点都在这两个点连线的垂直平分线上，矛盾。两种选择分别由 $r^k$ 与 $r^ks$ 实现，故这 $2n$ 个元素互异且穷尽全群。

> 续见 proofs/imp.dihedral-normal-form.2.md
