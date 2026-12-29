# 像闭包含零邻域与完备不变距离的逐次逼近
`imp.fa-fspace-openmap` · 推出 · strong 边 · 根 `../`

`def.f-space` F 空间与 Fréchet 空间 + `def.topological-vector-space` 拓扑向量空间 + `def.meager-set` 第一纲 / 第二纲 + `def.nowhere-dense` 无处稠密 + `def.closed-set` 闭集与闭包 + `def.metric-space` 距离空间 + `def.complete` 完备 + `def.dependent-choice` 依赖选择原理 + `thm.geometric-series` 几何级数 + `prop.baire-characterizations` Baire 空间的等价刻画 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `thm.open-mapping-f-space` F 空间开映射定理

。
由距离的平移不变性与三角不等式，$V_{n+1}-V_{n+1}\subseteq V_n$。由闭包的邻域判据与连续减法可得 $\overline A-\overline A\subseteq\overline{A-A}$：任取差的开邻域，由减法连续取两因子邻域并各自选取 $A$ 中一点，差仍在该邻域。于是


> 续见 proofs/imp.fa-fspace-openmap.3.md
