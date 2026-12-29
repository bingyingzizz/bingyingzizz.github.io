# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

$(X, f) \mapsto (X, u' \circ f)$ 满足 $\pi_{Y'}u'_{*}=\pi_{X'}$。于是 $\{\iota^{Y'}_{(X, u' f)}\}_{(X,f)}$ 是图 $F\pi_{X'}$ 到 $(p_{!}F)(Y')$ 的余锥，余极限的泛性质给唯一的 $(p_{!}F)(u') : (p_{!}F)(X') \to (p_{!}F)(Y')$，使 $(p_{!}F)(u')\circ\iota^{X'}_{(X,f)} = \iota^{Y'}_{(X,u'f)}$。函子性（保恒等与复合）由此公式与泛性质中的唯一性得到。
**（三）那条自然变换 $\alpha : F \implies p_{!}F \circ p$。** 取 $\alpha_{X} := \iota^{p(X)}_{(X,\,1_{p(X)})} : F(X) \to (p_{!}F)\bigl(p(X)\bigr)$。自然性：对 $u : X \to Y$，在 $p\downarrow p(Y)$ 中 $u$ 是 $(X, p(u)) \to (Y, 1_{p(Y)})$ 的态射（$1\circ p(u) = p(u)$），故 

> 续见 proofs/imp.kan-extension-exists.4.md
