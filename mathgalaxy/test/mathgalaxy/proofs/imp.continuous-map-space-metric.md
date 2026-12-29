# 用有限个紧集控制一致误差
`imp.continuous-map-space-metric` · 推出 · strong 边 · 根 `../`

`def.compact-open-topology` 紧开拓扑 + `def.metric-space` 距离空间 + `def.complete` 完备 + `prop.compact-basic-operations` 紧性的基本操作 + `ax.choice` 选择公理 → `prop.continuous-map-space-metric` 紧源函数空间的一致距离

空定义域时函数空间为单点。否则连续实函数 $d(f(-),g(-))$ 在紧空间上有最大值；对称性和三角不等式逐点成立，目标为度量空间时距离零也逐点给出相等。若 $f(K)\subset V$ 是紧开子基本条件，则紧集 $f(K)$ 到非空闭集 $X\setminus V$ 的距离为正（若任一集合为空则没有限制），故该条件容纳一致小球。反之，用有限多个半径 $\varepsilon/4$ 的球覆盖 $f(S)$，记中心为 $y_i$。相应闭球的原像 $K_i$ 紧且覆盖 $S$。条件 $g(K_i)\subset B(y_i,\varepsilon/2)$ 定义含 $f$ 的紧开邻域，并保证 $d_\infty(f,g)\le3\varepsilon/4$。
若目标完备，一致 Cauchy 列逐点有极限，对每个点选取一个极

> 续见 proofs/imp.continuous-map-space-metric.2.md
