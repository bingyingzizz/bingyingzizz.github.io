# 用米田引理读出右伴随在态射上的作用
`imp.adjoint-criterion` · 推出 · strong 边 · 根 `../`

`lem.yoneda` 米田引理 + `ax.choice` 选择公理 + `def.adjoint` 伴随函子 + `def.representable` 表示函子 → `thm.right-adjoint-criterion` 右伴随存在的判据

给出。具体地，取这条变换在源表示对象的恒等态射上的值。对任何指向此对象的态射，由预合成的自然性，变换在它上的值就是先走它再走所取的态射。代入恒等态射又说明选择唯一。于是 $G$ 在态射层也定义好了。

> 续见 proofs/imp.adjoint-criterion.4.md
