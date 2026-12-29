# 覆盖条件使层认得不交分解
`imp.disjoint-universal` · 推出 · strong 边 · 根 `../`

`def.universal-colimit` 万有余极限 + `def.disjoint-coproduct` 不交余积 + `def.canonical-topology` 标准拓扑 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `lem.yoneda` 米田引理 + `def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `prop.yoneda-embedding` 米田嵌入 → `prop.disjoint-universal` 不交万有余积与次标准拓扑

**(1) $\implies$ (2)。** 设 $J$ 满足两条覆盖条件（标准拓扑即是一个）。设 $T \to h_{X}$ 是层的态射，$T_{i} := T \times_{h_{X}} h_{X_{i}}$。只需证：对每个层 $F$，限制给出双射
$$\operatorname{Hom}(T, F) \;\cong\; \prod_{i} \operatorname{Hom}(T_{i}, F).$$
给定 $\alpha_{i} : T_{i} \to F$ 与 $t \in T(Z)$，记 $g : Z \to X$ 是 $t$ 的像，$Z_{i} = Z \times_{X} X_{i}$。族 $(Z_{i} \to Z)$ 生成 $g^{*}S$，由 `def.grothendieck-topology` 的拉回稳定性它

> 续见 proofs/imp.disjoint-universal.7.md
