# 逐测试对象粘合原像，再取局部像
`imp.sheaf-mono-epi-iso` · 推出 · strong 边 · 根 `../`

`prop.sheaf-epi-criterion` 满态射的局部判据 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.site-properties` 层范畴的极限与余极限 + `def.mono` 单态射与满态射 → `prop.sheaf-mono-epi-iso` 层中单满即同构

层的极限逐点计算（参见 `prop.site-properties`）；因此层的单态射 $m$（即核对的两个投影相等）正是逐点单射。

**1.** 设 $u$ 单且满。对 $s \in G(X)$，令
$$R = \{\, g : Y \to X \mid g^{*}s \in u_{Y}(F(Y)) \,\}.$$
这是一个筛，由 `prop.sheaf-epi-criterion`它是覆盖筛。$u$ 逐点单，所以对每个 $g \in R$，相应限制截面的原像 $t_{g}$ 唯一，从而 $g \mapsto t_{g}$ 是自然变换 $R \to F$。由 `def.sheaf`，该自然变换唯一地来自某个 $t \in F(X)$。$u(t)$ 与 $s$ 在 $R$ 上一致，$G$ 分离，故 $u(t) = s$。于是 $u$ 逐点双射，是同构。

> 续见 proofs/imp.sheaf-mono-epi-iso.2.md
