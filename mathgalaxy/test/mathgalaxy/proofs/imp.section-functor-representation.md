# 分别用关联层和终层表示截面，再逐项提升群运算
`imp.section-functor-representation` · 推出 · strong 边 · 根 `../`

`prop.associated-sheaf-sections` 关联层表示截面 + `prop.representable-preserves-limits` 可表函子保所有极限 + `def.section-functor` 截面函子 + `def.abelian-sheaf` 阿贝尔层 + `def.sheaf` 层 → `cor.section-functor-limits` 截面函子保小极限

**集合值层。** 由 `prop.associated-sheaf-sections`，固定 $X$ 后，$\Gamma(X,-)$ 由关联层 $X^\sharp$ 表示。全局截面则由终层表示。由 `prop.representable-preserves-limits`，二者都保持已有的小极限。这里小极限确实存在。在每个对象处取集合的极限，限制映射逐分量给出。覆盖上的相容族在每个分量中唯一粘合，粘合的唯一性保证它们满足图中的相容关系，故逐点极限仍是层。逐点泛性质给出的唯一映射也与限制交换。

> 续见 proofs/imp.section-functor-representation.2.md
