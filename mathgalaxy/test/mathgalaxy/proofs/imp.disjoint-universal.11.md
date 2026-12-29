# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

$\operatorname{Hom}(X_{i} \times_{X} X_{j}, Z) = \operatorname{Hom}(h_{X_{i} \times_{X} X_{j}}, h_{Z})$ 是单点，即 $X_{i} \times_{X} X_{j}$ 是始对象。万有性：对 $Y \to X$，层范畴中的万有性给出 $h_{Y} = \coprod h_{Y \times_{X} X_{i}}$，再用上面的 $\operatorname{Hom}$ 计算得 $Y = \coprod Y \times_{X} X_{i}$。$\blacksquare$
