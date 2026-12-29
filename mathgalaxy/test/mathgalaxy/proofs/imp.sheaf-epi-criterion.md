# 局部满给出右消去；反向用像上的余核对
`imp.sheaf-epi-criterion` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `def.cech-functor` Čech 函子 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.fibered-product` 纤维积 / 纤维余积 + `def.mono` 单态射与满态射 → `prop.sheaf-epi-criterion` 满态射的局部判据

**局部提升 $\implies$ 满。** 设 $a, b : G \to H$ 是层的态射且 $a u = b u$。对 $s \in G(X)$ 取覆盖使 $s|_{X_{i}} = u(t_{i})$，则
$$a(s)|_{X_{i}} = a u(t_{i}) = b u(t_{i}) = b(s)|_{X_{i}}.$$
$H$ 是层因而分离，故 $a(s) = b(s)$，即 $a = b$。

> 续见 proofs/imp.sheaf-epi-criterion.2.md
