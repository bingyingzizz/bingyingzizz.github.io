# 小基数测试空间的像在极限序数之下有界
`imp.ordinal-not-kappa-cg` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `prop.order-topology-basis` 序拓扑的标准基 + `thm.hartogs` Hartogs 定理 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `lem.infinite-cardinal-square` 无限基数的平方 + `def.condensation` 拓扑空间的凝聚态化 + `ax.choice` 选择公理 → `ex.ordinal-not-kappa-cg` 非界内紧生成的紧序数空间

**特征函数。** $\{\lambda\}$ 在 $X$ 中闭而不开，故 $\chi$ 不连续。对界内的 $S$ 与连续映射 $f:S\to X$，$f^{-1}(\{\lambda\})$ 既闭又开，故 $\chi f$ 连续。后复合与限制交换，给出态射 $\underline X\to\underline{\{0,1\}}$。这里 $\{0,1\}$ 取离散拓扑。假如它等于某个连续映射 $g$ 诱导的 $\underline g$，在单点空间上取值得 $g=\chi$，矛盾。
