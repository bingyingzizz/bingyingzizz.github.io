# 小基数测试空间的像在极限序数之下有界
`imp.ordinal-not-kappa-cg` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `prop.order-topology-basis` 序拓扑的标准基 + `thm.hartogs` Hartogs 定理 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `lem.infinite-cardinal-square` 无限基数的平方 + `def.condensation` 拓扑空间的凝聚态化 + `ax.choice` 选择公理 → `ex.ordinal-not-kappa-cg` 非界内紧生成的紧序数空间

**在原拓扑中不开。** 对 $b<\lambda$，若 $b$ 有限，$b+1$ 也有限。若 $b$ 无限，把 $b$ 送到 $0$，把自然数 $n$ 送到 $n+1$，其余元素不动，便得双射 $b+1\to b$。两种情形下 $b+1$ 都能单射进 $\kappa$，故 $b+1<\lambda$。由 `prop.order-topology-basis`，$\lambda$ 的每个开邻域都含某个 $(b,\lambda]$，其中 $b<\lambda$，它含有不同于 $\lambda$ 的点 $b+1$。所以 $\{\lambda\}$ 在 $X$ 中不开。

> 续见 proofs/imp.ordinal-not-kappa-cg.7.md
