# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

取 $T = h_{X}$（此时 $T_{i} = h_{X_{i}}$）得 $h_{X} = \coprod h_{X_{i}}$；对一般的 $T \to h_{X}$ 得 $T = \coprod T_{i}$，即**万有性**。**不交性**：$h_{X_{i}} \to h_{X}$ 单；$i \ne j$ 时 $h_{X_{i}} \times_{h_{X}} h_{X_{j}} = h_{0}$，而对层 $F$ 有 $\operatorname{Hom}(h_{0}, F) = F(0)$ 为单点集，故 $h_{0}$ 是层范畴的始对象。

> 续见 proofs/imp.disjoint-universal.10.md
