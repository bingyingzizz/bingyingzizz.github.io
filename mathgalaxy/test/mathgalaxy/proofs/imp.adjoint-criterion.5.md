# 用米田引理读出右伴随在态射上的作用
`imp.adjoint-criterion` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `ax.choice` 选择公理 + `def.adjoint` 伴随函子 + `def.representable` 表示函子 → `thm.right-adjoint-criterion` 右伴随存在的判据

对 $h : W \to Y$、$g : Y \to Z$：$T_{g h} = \alpha_{Z}\circ(g h\circ-)\circ\alpha_{W}^{-1} = \bigl(\alpha_{Z}\circ(g\circ-)\circ\alpha_{Y}^{-1}\bigr)\circ\bigl(\alpha_{Y}\circ(h\circ-)\circ\alpha_{W}^{-1}\bigr) = T_{g}\circ T_{h}$（中间的 $\alpha_{Y}^{-1}\alpha_{Y}$ 抵消）。即 $G(g h)\circ- = (G(g)\circ-)\circ(G(h)\circ-) = (G(g)G(h))\circ-$，由米田引理的双射唯一性得 $G(g \circ h) = G(g) \circ G(h)$。

> 续见 proofs/imp.adjoint-criterion.6.md
