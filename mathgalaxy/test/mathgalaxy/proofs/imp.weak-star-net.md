# 有限交缩小半径，再取指标的共同上界
`imp.weak-star-net` · 推出 · strong 边 · 根 `../`

`def.weak-star-topology` 弱*拓扑 + `def.topology-base` 基与子基 + `def.neighborhood-basis` 邻域与邻域基 + `def.net` 网 + `def.topology-subbase` 子基 + `prop.topology-basis-criterion` 拓扑基的生成判据 + `def.topological-convergence` 极限（滤子/网） → `prop.weak-star-net` 弱星收敛的判据

使所有求值连续的最弱拓扑必须包含各求值映射下标量开集的原像。由 `prop.topology-basis-criterion`，这些原像生成唯一最粗拓扑；依 `def.topology-subbase`，其有限交全体构成拓扑基。若交集含 $f$，则在每个对应开集中取以 $f(x_j)$ 为中心的小开球，半径取这些正数的最小值，就得到题中的集合。空交为全空间，可取唯一测试点 $0$。反之所列集合本身就是有限个开原像的交。

> 续见 proofs/imp.weak-star-net.2.md
