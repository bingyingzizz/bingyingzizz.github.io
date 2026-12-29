# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

**标准拓扑满足两条覆盖条件。** 令 $S$ 是族 $(X_{i} \to X)$ 生成的筛，$g : Y \to X$ 任意。$g^{*}S$ 由 $Y_{i} = Y \times_{X} X_{i} \to Y$ 生成，而万有性给出 $Y = \coprod Y_{i}$；$Y_{i} \to Y$ 单，$i \ne j$ 时 $Y_{i} \times_{Y} Y_{j}$ 映到始对象，故是始对象。于是 $\operatorname{Hom}(g^{*}S, h_{Z}) = \prod_{i} \operatorname{Hom}(Y_{i}, Z) = \operatorname{Hom}(Y, Z)$，即 $S$ 是标准覆盖。指标集不是单点集时，空筛覆盖始对象同理：映到它的对象都是始对象，

> 续见 proofs/imp.disjoint-universal.5.md
