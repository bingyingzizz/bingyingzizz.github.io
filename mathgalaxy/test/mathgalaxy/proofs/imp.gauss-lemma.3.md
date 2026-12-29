# 测地变分与法坐标下的度量展开
`imp.gauss-lemma` · 推出 · strong 边 · 根 `../`

`def.exponential-map` 指数映射 + `prop.geodesic-existence` 测地线的局部存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `lem.normal-coord-euclidean` 法坐标的欧氏性 → `lem.gauss-lemma` Gauss 引理

$s=0$，右边等于 $\langle v,w\rangle$。由于 $J(0,0)=0$，从 $0$ 积分至 $1$，左边得到 $\langle(\mathrm d\exp_p)_v v,(\mathrm d\exp_p)_v w\rangle$，正合所求。

> 续见 proofs/imp.gauss-lemma.4.md
