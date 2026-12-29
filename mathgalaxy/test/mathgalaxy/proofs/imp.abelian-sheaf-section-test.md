# 用整数群检测元素，再逐元素粘合同态
`imp.abelian-sheaf-section-test` · 推出 · strong 边 · 根 `../`

`def.presheaf-valued` 取值一般的预层与层 + `def.sheaf` 层 + `def.abelian-sheaf` 阿贝尔层 → `prop.abelian-sheaf-section-test` 阿贝尔层的底集合判据

按 `def.presheaf-valued`，若 $M$ 为阿贝尔层，则对每个阿贝尔群 $A$，预层 $U\mapsto\operatorname{Hom}(A,M(U))$ 都是集合值层。令 $A=\mathbb Z$，在 $1$ 处求值给出与底集合预层的自然同构，其逆将 $x$ 送到 $n\mapsto nx$。

反过来，设底集合预层是层。固定 $A$，给定 $U$ 上一个覆盖筛及一族相容同态 $h_f:A\to M(V)$，其中 $f:V\to U$ 属于该筛。对每个 $a\in A$，由 `def.sheaf` 把 $h_f(a)$ 唯一粘合为 $h(a)\in M(U)$。由于限制映射是同态，$h(a+b)$ 与 $h(a)+h(b)$ 在筛中每条箭头上限制相等，故两者相等。于是 $h$ 是同态，唯一性也由逐元素的唯一性得到。
