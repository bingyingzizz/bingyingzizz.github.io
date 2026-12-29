# 逐测试对象粘合原像，再取局部像
`imp.sheaf-mono-epi-iso` · 推出 · strong 边 · 根 `../`

`prop.sheaf-epi-criterion` 满态射的局部判据 + `def.sheaf` 层 + `def.grothendieck-topology` Grothendieck 拓扑 + `prop.site-properties` 层范畴的极限与余极限 + `def.mono` 单态射与满态射 → `prop.sheaf-mono-epi-iso` 层中单满即同构

**2. 存在性。** 对每个 $s\in G(X)$，将上面由能沿 $u$ 提升的限制组成的筛记为 $R_s$，将 $X$ 上的覆盖筛全体记为 $J(X)$。令
$$I(X)=\{s\in G(X):R_s\in J(X)\}.$$
`def.grothendieck-topology` 中的拉回稳定性说明 $I$ 是子预层。$I$ 是层：覆盖筛上的相容族在 $G$ 中唯一粘合成 $s$，而由拓扑的传递性 $s$ 仍局部地落在 $u$ 的像里，即 $s \in I(X)$。$u$ 穿过 $I$，$F \to I$ 按局部判据是满的，$I \to G$ 是单的。

> 续见 proofs/imp.sheaf-mono-epi-iso.3.md
