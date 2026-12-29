# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

唯一性：设 $\delta : p_{!}F \implies G$ 也满足 $\gamma = (\delta \circ p)\circ\alpha$。由 (二) 的公式 $\iota^{X'}_{(X,f)} = (p_{!}F)(f)\circ\alpha_{X}$（取 $u'=f : p(X)\to X'$、腿 $(X, 1_{p(X)})$），再用 $\delta$ 的自然性：$\delta_{X'}\iota^{X'}_{(X,f)} = \delta_{X'}(p_{!}F)(f)\alpha_{X} = G(f)\delta_{p(X)}\alpha_{X} = G(f)\gamma_{X} = c_{(X,f)}$，所以 $\delta_{X'}=\widetilde{\gamma}_{X'}$。
因此 $\delta\mapsto(\delta\circ p)\circ\alpha$ 是从 $\operatorname{Nat}(p_{!}F, G)$ 到 $\operatorname{Nat}(F, G \circ p)$ 的双射，$(p_{!}F,\alpha)$ 是左 Kan 延拓。

> 续见 proofs/imp.kan-extension-exists.8.md
