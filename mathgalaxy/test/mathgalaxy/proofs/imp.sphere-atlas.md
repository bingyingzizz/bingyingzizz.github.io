# 写出两张图卡的逆并计算换图
`imp.sphere-atlas` · 推出 · strong 边 · 根 `../`

`def.unit-sphere` 单位球面 + `def.manifold-chart` 图卡 + `prop.subspace-continuity` 子空间拓扑的映射判据 → `prop.sphere-atlas` 球面的球极图册

两极是闭单点，去极开集覆盖球面。用 $\varepsilon=1,-1$ 分别表示去北极和去南极。按 `def.unit-sphere` 有 $\|y\|^2=1-t^2$，故 $u=y/(1-\varepsilon t)$ 满足 $\|u\|^2=(1+\varepsilon t)/(1-\varepsilon t)$。解得逆式
$$u\longmapsto\frac{(2u,\varepsilon(\|u\|^2-1))}{1+\|u\|^2}.$$
因 $4s+(s-1)^2=(1+s)^2$，其中 $s=\|u\|^2$，所得点在球面上且异于所去的极点。代回原式得 $u$。两方向的分母都不为零，按 `prop.subspace-continuity` 均连续。换到另一张卡时得到 $u/\|u\|^2$，在去心空间光滑且自逆。$n=0$ 时每张卡把单点送到 $\mathbb R^0$，交叠为空。由 `def.manifold-chart` 得结论。
