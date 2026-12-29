# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

**(2) $\implies$ (1)。** 对每个 $Z$：
$$\operatorname{Hom}(X, Z) = \operatorname{Hom}(h_{X}, h_{Z}) = \prod_{i} \operatorname{Hom}(h_{X_{i}}, h_{Z}) = \prod_{i} \operatorname{Hom}(X_{i}, Z),$$
故 $X = \coprod X_{i}$。米田嵌入全忠实且保纤维积，所以 $h_{X_{i}} \to h_{X}$ 单给出 $X_{i} \to X$ 单。$i \ne j$ 时 $h_{X_{i} \times_{X} X_{j}}$ 是始层，于是 

> 续见 proofs/imp.disjoint-universal.11.md
