# 沿逗号范畴取余极限
`imp.kan-extension-exists` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.comma-category` 逗号范畴 + `def.limit` 极限/余极限 + `ax.choice` 选择公理 → `prop.kan-extension-exists` 有余极限时 Kan 延拓总存在

当 $\mathcal C$ 小且 $\mathcal C'$ 局部小时，$X$ 的选取构成小集且每个 $\operatorname{Hom}(pX,X')$ 是小集，逗号范畴的对象构成小集，箭头则由两个对象和源范畴中的箭头确定，所以 $p\downarrow X'$ 自动是小范畴。取图 $F \circ \pi_{X'} : p\downarrow X' \to \mathcal{D}$，按 `def.limit` 取其余极限。$\mathcal C'$ 的对象未必组成小集，故在容纳源范畴、目标范畴与候选余锥的较大宇宙中用选择公理，为各 $X'$ 同时选定余极限余锥，若这族余锥已经给定就直接取用。所选的顶点记为 $(p_{!}F)(X')$，余锥的腿记为 $\iota^{X'}_{(X,f)} : F(X) \to (p_{!}F)(X')$。
**（二）在态射上的值。** 给定 $u' : X' \to Y'$，函子 $u'_{*} : p\downarrow X' \to p\downarrow Y'$，

> 续见 proofs/imp.kan-extension-exists.3.md
