# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

**组成左伴随。** 断言说明 $(F(X),\eta_X)$ 对每个 $X$ 都是从 $X$ 到 $G$ 的泛箭头。由 `prop.adjunction-universal-arrows`，$F$ 在态射上有唯一的作用，使它成为函子且 $\eta$ 自然，这时 $F$ 是 $G$ 的左伴随，单位为 $\eta$。

> 续见 proofs/imp.saft.9.md
