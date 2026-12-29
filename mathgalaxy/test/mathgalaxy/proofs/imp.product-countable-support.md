# 用坐标依赖性构造一个 $\sigma$ 代数
`imp.product-countable-support` · 推出 · strong 边 · 根 `../`

`def.product-sigma` 积 σ-代数 + `prop.generated-classes-minimal` 生成的集合族的最小性 + `def.product-topology` 积拓扑 + `def.borel` Borel σ-代数 + `prop.countable-union` 至多可数集的可数并 + `def.countable-choice` 可数选择公理 → `prop.product-countable-support` 积可测集只依赖至多可数个坐标

全集由空指标集决定。取补时可保留同一指标集，取可数并时可取各指标集的并，它仍至多可数。这里使用可数选择。故有此性质的集合组成一个 $\sigma$ 代数，且包含每个单坐标柱集，因而包含积 $\sigma$ 代数。

零点单集是各坐标闭柱集 $\{x:x_i=0\}$ 的交，因而闭。给定至多可数的 $J\subset I$，取 $i\notin J$，把零点第 $i$ 坐标改为 $1$，在 $J$ 上的坐标不变，却已离开该单集。
