# 按有限不交分解的各片拆分增广 Čech 复形
`imp.cech-finite-disjoint-acyclic` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `prop.condensed-criterion` 凝聚态集的刻画 + `prop.cech-section-vanishing` 带截面的覆盖上 Čech 零调 → `lem.cech-finite-disjoint-acyclic` 有限不交覆盖的 Čech 零调

不同分支相交为空，$M(\emptyset)=0$。因此每个非负次数的余链群都是 $\prod_i M(S_i)$，只剩下所有指标相同的分量。各面映射在这些分量上均为恒等，故从第零次开始微分依次为零、恒等、零、恒等。增广 $M(S)\to\prod_iM(S_i)$ 由有限余积判据为同构，因而增广复形正合。也可直接用 `prop.cech-section-vanishing`。合并覆盖所得的 $\coprod_i S_i\to S$ 是同构，其逆给出截面。
