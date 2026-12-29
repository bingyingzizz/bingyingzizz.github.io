# 分别用关联层和终层表示截面，再逐项提升群运算
`imp.section-functor-representation` · 推出 · strong 边 · 根 `../`

`prop.associated-sheaf-sections` 关联层表示截面 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.section-functor` 截面函子 + `def.abelian-sheaf` 阿贝尔层 + `def.sheaf` 层 → `cor.section-functor-limits` 截面函子保小极限

**终对象处的取值。** 若 $E$ 终，则 $h_E(T)$ 对每个 $T$ 都是单点集，任意覆盖筛上都有唯一的相容族和唯一的粘合。因此 $h_E$ 本身是终层，$E^\sharp\cong h_E$。将截面的表示公式用于 $E$ 即得所述自然同构。

> 续见 proofs/imp.section-functor-representation.3.md
