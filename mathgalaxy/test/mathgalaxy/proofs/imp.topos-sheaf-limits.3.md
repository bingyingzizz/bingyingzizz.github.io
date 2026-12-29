# 层 $\iff$ 把余极限变成极限
`imp.topos-sheaf-limits` · 推出 · strong 边 · 根 `../`

`thm.giraud` Giraud 定理 + `prop.topos-covering-epi` 拓扑斯中覆盖即余积满射 + `def.sheaf` 层 + `def.canonical-topology` 标准拓扑 → `prop.topos-sheaf-limits` 拓扑斯上的层即保极限的预层

现在取 $X$ 上任意标准覆盖筛 $R$。由 Giraud 定理取一个小拓扑生成族，列出所有定义域在其中且属于 $R$ 的箭头。由局部小性，这给出小族。它联合满：若两个以 $X$ 为源的箭头在所列箭头上相同，则对任意 $f:Y\to X$ 属于 $R$，把 $f$ 与从各生成对象到 $Y$ 的全部箭头复合，所得都在所列族中。因这些到 $Y$ 的箭头覆盖，由可表示层的分离性，两箭头与 $f$ 复合后相同。再用 $R$ 的覆盖性，两箭头相同。故由拓扑斯中覆盖族的满态射判据，该小族覆盖。

> 续见 proofs/imp.topos-sheaf-limits.4.md
