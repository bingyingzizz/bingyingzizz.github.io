# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

在 $X'$ 处，对 $(X, f) \in p\downarrow X'$ 令 $c_{(X,f)} := G(f)\circ\gamma_{X} : F(X) \to G(p(X)) \to G(X')$。这是图 $F\pi_{X'}$ 到 $G(X')$ 的余锥：若 $u : (X,f)\to(Y,f')$，则 $c_{(Y,f')}\circ F(u) = G(f')\gamma_{Y}F(u) = G(f')G(p(u))\gamma_{X} = G(f' \circ p(u))\gamma_{X} = G(f)\gamma_{X} = c_{(X,f)}$（用 $\gamma$ 的自然性）。于是得唯一的 $\widetilde{\gamma}_{X'} : (p_{!}F)(X') \to G(X')$ 使 $\widetilde{\gamma}_{X'}\iota^{X'}_{(X,f)} = c_{(X,f)}$。

> 续见 proofs/imp.kan-extension-exists.6.md
