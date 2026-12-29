# 用米田引理读出右伴随在态射上的作用
`imp.adjoint-criterion` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `ax.choice` 选择公理 + `def.adjoint` 伴随函子 + `def.representable` 表示函子 → `thm.right-adjoint-criterion` 右伴随存在的判据

**$G$ 是函子。** 记上面的复合自然变换为 $T_{g}$，则 $T_{g} = G(g) \circ -$（这就是 $G(g)$ 的定义）。$g = 1_{Y}$ 时 $T_{1_{Y}} = \alpha_{Y}\circ\alpha_{Y}^{-1}$ 是恒等变换，而恒等变换也是 $1_{G(Y)}\circ-$，由米田引理的唯一性 $G(1_{Y}) = 1_{G(Y)}$（注意 $\alpha_{Y}^{-1}$ 是一族以 $X$ 为变量的 Hom 集双射，$1_{Y}$ 是态射，不能作为求值的对象）。

> 续见 proofs/imp.adjoint-criterion.5.md
