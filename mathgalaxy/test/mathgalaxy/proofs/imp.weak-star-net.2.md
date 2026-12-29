# 有限交缩小半径，再取指标的共同上界
`imp.weak-star-net` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `def.topology-base` 基与子基 + `def.neighborhood-basis` 邻域与邻域基 + `def.net` 网 + `def.topology-subbase` 子基 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `def.topological-convergence` 极限（滤子/网） → `prop.weak-star-net` 弱星收敛的判据

网弱星收敛时，只取单个测试点即得逐点收敛。反之，逐点收敛为每个测试点给出一个起始指标。由有向性，这有限个指标有共同上界，其后的项同时满足全部约束。故网最终落入每个弱星邻域。
