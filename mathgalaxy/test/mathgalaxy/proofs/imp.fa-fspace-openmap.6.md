# 像闭包含零邻域与完备不变距离的逐次逼近
`imp.fa-fspace-openmap` · 推出 · strong 边 · 根 `../`

`def.f-space` F 空间与 Fréchet 空间 + `def.topological-vector-space` 拓扑向量空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.closed-set` 闭集与闭包 + `def.metric-space` 距离空间 + `def.complete` 完备 + `def.dependent-choice` 依赖选择原理 + `thm.geometric-series` 几何级数 + `prop.baire-characterizations` Baire 空间的等价刻画 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.open-mapping-f-space` F 空间开映射定理

证明 $y_n\to0$ 不需 $Y$ 可度量化。任给零邻域 $D$，由加法连续选对称开零邻域 $H$ 使 $H+H\subseteq D$；若 $y\in\overline H$，则 $(y+H)\cap H\ne\emptyset$，故 $\overline H\subseteq H-H\subseteq D$。因 $T$ 连续，$T(V_n)\subseteq H$ 对充分大的 $n$ 成立，所以 $y_n\in\overline{T(V_n)}\subseteq D$。又 $Ts_m=y_1-y_{m+1}\to y_1$，

> 续见 proofs/imp.fa-fspace-openmap.7.md
