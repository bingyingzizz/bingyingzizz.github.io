# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

**构造。** 固定 $X \in \mathcal{C}$，考虑逗号范畴 $X \downarrow G$（对象是 $(Y, f)$，$f : X \to G(Y)$；态射 $(Y,f)\to(Y',f')$ 是 $v : Y\to Y'$ 使 $G(v)f=f'$）。它的对象集是 $\coprod_{Y}\operatorname{Hom}_{\mathcal{C}}(X, G(Y))$，是小集（$\mathcal{D}$ 小、$\mathcal{C}$ 局部小），任意两对象间的态射也是 $\mathcal D$ 中相

> 续见 proofs/imp.saft.3.md
