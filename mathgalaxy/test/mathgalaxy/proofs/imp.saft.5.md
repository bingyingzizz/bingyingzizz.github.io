# 在逗号范畴上取极限，造出泛箭头
`imp.saft` · 推出 · strong 边 · 根 `../`

`ax.choice` 选择公理 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `def.universal-arrow` 泛箭头 + `def.preserves-limit` 保极限的函子 + `def.final-initial` 终对象 / 始对象 + `def.limit` 极限/余极限 + `def.comma-category` 逗号范畴 → `thm.saft` 伴随函子定理

**单位。** $G$ 保极限，所以 $\bigl(G(F(X)),\ G(\pi_{(Y,f)})\bigr)$ 是图 $G\circ\Pi$ 的极限。而 $\{f : X \to G(Y)\}_{(Y,f)}$ 是 $G\circ\Pi$ 的锥（相容性正是逗号范畴态射的定义 $G(v)f=f'$），顶点为 $X$。泛性质给唯一的

$$\eta_X:X\longrightarrow G(F(X)),\qquad G(\pi_{(Y,f)})\circ\eta_X=f\quad(\forall (Y,f)\in X\downarrow G).$$

> 续见 proofs/imp.saft.6.md
