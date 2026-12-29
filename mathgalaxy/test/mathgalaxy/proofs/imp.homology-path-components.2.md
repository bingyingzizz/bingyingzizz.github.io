# 单形的像道路连通，故奇异链复形按分块分解
`imp.homology-path-components` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.standard-simplex` 标准单纯形 + `prop.path-components` 道路可达关系与分支的极大性 → `prop.homology-path-components` 同调的分支直和

$\sigma$ 的各个面与 $\sigma$ 落在同一个 $X_j$ 中，故边界算子保持这一分解。链 $c=\sum_jc_j$ 只有有限个非零分量，$\partial c=0$ 当且仅当每个 $\partial c_j=0$，而 $c$ 是边界当且仅当每个 $c_j$ 是 $S_*(X_j)$ 中的边界，因为有限个分量的原像可以相加。所以闭链群与边界群都是相应的直和，取商即得所述同构，它由各包含映射诱导。
