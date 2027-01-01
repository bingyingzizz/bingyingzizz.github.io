# 生成筛上的相容族就是等化子
`imp.sheaf-descent` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.pretopology` 预拓扑 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 + `def.natural-transformation` 自然变换 → `thm.sheaf-descent` 层的下降条件

**约定。** 预拓扑生成的拓扑：$X$ 上的筛 $R$ 是覆盖筛，当且仅当它包含某个覆盖族 $U=(f_i:X_i\to X)$ 生成的筛 $S_U$。这确是拓扑：恒等是覆盖族；拉回稳定由 $f^*R\supseteq f^*S_U\supseteq S_{f^*U}$ 给出；若筛 $S$ 包含覆盖族 $(f_i)$ 且沿 $S$ 中各箭头拉回 $R$ 都覆盖，则在每个 $f_i^*R$ 中取覆盖族 $(g_{ij})_j$。复合族 $(f_i g_{ij})_{i,j}$ 覆盖且包含于 $R$，故传递性成立。「层」指对这个拓扑的层。

> 续见 proofs/imp.sheaf-descent.2.md
