# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

**反方向。** 由 `thm.right-adjoint-preserves-limits`，右伴随保持一切已有的极限。∎

> 当 $\mathcal D$ 小且完备、目标范畴局部小时，可以从 $G$ 保极限构造左伴随。关键是使 $F(X)$ 和 $\eta_X$ 构成逗号范畴的始对象。保极限给出所需的态射，投影对逗号范畴态射的相容性保证唯一性。
