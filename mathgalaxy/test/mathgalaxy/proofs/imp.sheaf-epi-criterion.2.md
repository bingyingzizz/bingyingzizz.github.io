# 局部满给出右消去；反向用像上的余核对
`imp.sheaf-epi-criterion` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `def.cech-functor` Čech 函子 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.fibered-product` 纤维积 / 纤维余积 + `def.mono` 单态射与满态射 → `prop.sheaf-epi-criterion` 满态射的局部判据

**满 $\implies$ 局部提升。** 令 $I \subseteq G$ 是 $u$ 的逐点像预层，$P := G \sqcup_{I} G$ 是预层推出，$P(X) = G(X) \sqcup_{I(X)} G(X)$：元素 $s \in G(X)$ 的两份拷贝相等当且仅当 $s \in I(X)$。记 $P^{\sharp}$ 为层化，$i_{1}, i_{2} : G \to P^{\sharp}$ 为两个自然态射。由构造 $i_{1} u = i_{2} u$；$u$ 在层范畴中满，故 $i_{1} = i_{2}$。

> 续见 proofs/imp.sheaf-epi-criterion.3.md
