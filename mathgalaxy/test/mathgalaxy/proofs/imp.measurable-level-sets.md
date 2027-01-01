# 用有理端点的射线生成开集
`imp.measurable-level-sets` · 推出 · strong 边 · 根 `../`

`prop.measurable-criterion` 可测性的两条判定准则 + `def.borel` Borel σ-代数 + `def.extended-real` 扩充实数 [−∞,+∞] + `prop.order-topology-basis` 序拓扑的标准基 + `lem.archimedean` Archimedes 性质 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `prop.measurable-level-sets` 实值与扩充实值函数的水平集判据

必要性来自严格上射线是开集。反过来，在扩充实轴上，设 $\mathcal A$ 由 $(q,+\infty]$（$q\in\mathbb Q$）生成。对任意实数 $a$，由有理数稠密性，
$$(a,+\infty]=\bigcup_{q>a}(q,+\infty],\qquad [-\infty,a)=\bigcup_{q<a}[-\infty,q],$$
其中并都只取有理指标，右式中的闭射线是生成元的补。因此两类开射线都在 $\mathcal A$ 中。由序拓扑的开区间基和有理数稠密性，有理端点的开射线及其两两交构成可数基，任意开集是这些基元的可数并，故 $\mathcal A$ 即 Borel 族。限制到实轴同

> 续见 proofs/imp.measurable-level-sets.2.md
