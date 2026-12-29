# 小基数测试空间的像在极限序数之下有界
`imp.ordinal-not-kappa-cg` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `prop.order-topology-basis` 序拓扑的标准基 + `thm.hartogs` Hartogs 定理 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `lem.infinite-cardinal-square` 无限基数的平方 + `def.condensation` 拓扑空间的凝聚态化 + `ax.choice` 选择公理 → `ex.ordinal-not-kappa-cg` 非界内紧生成的紧序数空间

**测试映射的像有界。** 设 $S$ 是界内紧 Hausdorff 空间，$f:S\to X$ 连续，令 $B=f(S)\setminus\{\lambda\}$。由 `thm.hartogs`，每个 $\beta\in B$ 都能单射进 $\kappa$。用 `ax.choice` 对每个 $\beta\in B$ 选定这样的单射，再对 $\bigcup B$ 的每个元素选定一个含它的 $\beta\in B$，便得到 $\bigcup B$ 到 $B\times\kappa$ 的单射。又 $|B|\le|S|<\kappa$，由 `lem.infinite-cardinal-square`，$\bigcup B$ 能单射进 $\kappa\times\kappa$，从而能单射进 $\kappa$。由 `prop.ordinal-successor-limit`，

> 续见 proofs/imp.ordinal-not-kappa-cg.5.md
