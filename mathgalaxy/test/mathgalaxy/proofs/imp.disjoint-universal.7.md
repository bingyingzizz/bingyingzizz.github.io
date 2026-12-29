# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

覆盖 $Z$，且 $t|_{Z_{i}} \in T_{i}(Z_{i})$。元素 $u_{i} := \alpha_{i}(t|_{Z_{i}})$ 相容：若 $W \to Z$ 同时穿过 $Z_{i}$ 与 $Z_{j}$（$i \ne j$），则 $W$ 映到始对象，由严格性 $W$ 是始对象，被空筛覆盖，$F(W)$ 是单点；$i = j$ 时穿过单态射 $Z_{i} \to Z$ 的方式唯一。由 `def.sheaf`，有唯一 $\alpha(t) \in F(Z)$ 使 $\alpha(t)|_{Z_{i}} = u_{i}$。唯一性给出 $\alpha$ 的自然性；当 $g$ 穿过 $X_{i}$ 时 $Z_{i} = Z$，故 $\alpha|_{T_{i}} = \alpha_{i}$；任何限制到各 

> 续见 proofs/imp.disjoint-universal.8.md
