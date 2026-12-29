# 用有限个紧集控制一致误差
`imp.continuous-map-space-metric` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `def.metric-space` 距离空间 + `def.complete` 完备 + `prop.compact-basic-operations` 紧性的基本操作 + `ax.choice` 选择公理 → `prop.continuous-map-space-metric` 紧源函数空间的一致距离

限得 $f$（伪度量时用选择公理；度量时极限唯一）。在一致 Cauchy 估计中固定一项、令另一项逐点趋于极限，得一致收敛。借助一项连续函数把误差分成两个一致误差和一个局部振幅，三者各小于 $\varepsilon/3$，故 $f$ 连续。
