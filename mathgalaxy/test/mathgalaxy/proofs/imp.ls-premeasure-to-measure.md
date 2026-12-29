# F 的预测度 $\implies \mathbb{R}$ 上的 Borel 测度
`imp.ls-premeasure-to-measure` · 推出 · strong 边 · 根 `../`

`prop.ls-premeasure` 半开区间增量给出的预测度 + `prop.caratheodory-extension` Carathéodory 扩张定理 + `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性 + `prop.measure-basic` 测度的基本性质 + `prop.borel-half-open` 实轴的半开区间生成 Borel 族 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.ls-exists` 分布函数与 Borel 测度的对应

由半开区间上的预测度构造，增量定义了有界半开区间有限不交并所成环上的预测度。由扩张定理得到生成的 $\sigma$ 代数上的测度。该环由半开区间作有限不交并得到，由 `prop.borel-half-open` 知它生成 Borel 族。区间 $(-n,n]$ 测度有限且穷尽实轴，故所得测度局部有限且 $\sigma$-有限。任何满足同一增量公式的测度由有限可加性在环上与它一致，再由扩张唯一性定理，二者在 Borel 族上相等。

> 续见 proofs/imp.ls-premeasure-to-measure.2.md
