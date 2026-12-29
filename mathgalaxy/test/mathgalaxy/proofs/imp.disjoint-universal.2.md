# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

**两个关于始对象的事实。** 设 (1) 成立。若 $I$ 中有两个不同指标 $i \ne j$，则始对象 $0 = X_{i} \times_{X} X_{j}$ 是**严格的**：设有 $Y \to 0$，记复合 $Y \to X$。由 `def.universal-colimit` 的万有性得 $Y = \coprod_{k} Y_{k}$，$Y_{k} := Y \times_{X} X_{k}$。因 $Y \to X$ 穿过单态射 $X_{i}$ 与 $X_{j}$，投影 $Y_{i} \to Y$、$Y_{j} \to Y$ 都是同构。给定 $a, b : Y \to Z$，由余积的泛性质可取 $c : Y \to Z$ 使它在第 $i$ 个分量上是 $a$、在第 $j$ 个分量上是 

> 续见 proofs/imp.disjoint-universal.3.md
