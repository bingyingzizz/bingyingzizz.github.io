# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

$\widetilde{\gamma}$ 对 $X'$ 自然：对 $u' : X' \to Y'$，两条路径在每条腿 $\iota^{X'}_{(X,f)}$ 上的值都是 $G(u'f)\gamma_{X}$，由余极限泛性质的唯一性相等。又 $\widetilde{\gamma}_{p(X)}\alpha_{X} = c_{(X, 1)} = \gamma_{X}$，即 $\gamma = (\widetilde{\gamma}\circ p)\circ\alpha$。

> 续见 proofs/imp.kan-extension-exists.7.md
