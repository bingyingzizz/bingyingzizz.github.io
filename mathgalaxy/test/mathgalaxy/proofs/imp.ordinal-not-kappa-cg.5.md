# 小基数测试空间的像在极限序数之下有界
`imp.ordinal-not-kappa-cg` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `prop.order-topology-basis` 序拓扑的标准基 + `thm.hartogs` Hartogs 定理 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `lem.infinite-cardinal-square` 无限基数的平方 + `def.condensation` 拓扑空间的凝聚态化 + `ax.choice` 选择公理 → `ex.ordinal-not-kappa-cg` 非界内紧生成的紧序数空间

$\gamma=\bigcup B$ 是序数，且是 $B$ 的上确界。若 $\gamma\ge\lambda$，则 $\lambda\subseteq\gamma$ 也能单射进 $\kappa$，矛盾。故 $\gamma<\lambda$，$B$ 的元素都不超过 $\gamma$，从而
$$f^{-1}(\{\lambda\})=f^{-1}((\gamma,\lambda])$$
在 $S$ 中开。因此 $\{\lambda\}$ 在 $k_\kappa X$ 中开。

> 续见 proofs/imp.ordinal-not-kappa-cg.6.md
