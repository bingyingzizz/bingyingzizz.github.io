# 小基数测试空间的像在极限序数之下有界
`imp.ordinal-not-kappa-cg` · 推出 · strong 边 · 根 `../`

`def.kappa-compactly-generated` 界内紧生成空间 + `prop.order-topology-basis` 序拓扑的标准基 + `thm.hartogs` Hartogs 定理 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `lem.infinite-cardinal-square` 无限基数的平方 + `def.condensation` 拓扑空间的凝聚态化 + `ax.choice` 选择公理 → `ex.ordinal-not-kappa-cg` 非界内紧生成的紧序数空间

**紧 Hausdorff 性。** 设 $\alpha<\beta\le\lambda$。由 `prop.ordinal-successor-limit`，$\alpha+1\le\beta$，故 $[0,\alpha+1)=[0,\alpha]$ 与 $(\alpha,\lambda]$ 是分离两点的不交开集。给定 $X$ 的开覆盖，假设某个 $[0,a]$ 不能由有限个成员覆盖，取最小的这种 $a$。单点集 $[0,0]$ 由一个成员覆盖，故 $a>0$。取含 $a$ 的成员 $V$。由 `prop.order-topology-basis`，存在 $b<a$ 使 $(b,a]\subseteq V$。由最小性，$[0,b]$ 有有限子覆盖，添上 $V$ 就覆盖了 $[0,a]$，矛盾。取 $a=\lambda$ 即知 $X$ 

> 续见 proofs/imp.ordinal-not-kappa-cg.3.md
