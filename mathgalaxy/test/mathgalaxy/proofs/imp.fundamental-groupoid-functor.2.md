# 把道路拼接的算律译成群胚公理
`imp.fundamental-groupoid-functor` · 推出 · strong 边 · 根 `../`

`lem.path-product` 道路拼接的算律 + `def.fundamental-groupoid` 基本群胚 + `def.path-concatenation` 道路拼接 + `def.path-homotopy` 道路同伦 + `def.groupoid` 群胚 + `def.functor` 函子 + `prop.pi1-group` π₁ 是群 → `prop.fundamental-groupoid-functor` 基本群胚的函子性

**函子性。** 若 $F$ 是从 $\alpha$ 到 $\alpha'$ 的道路同伦，则 $f\circ F$ 是从 $f\circ\alpha$ 到 $f\circ\alpha'$ 的道路同伦，故 $\Pi_1(f)$ 在态射上良定义。按拼接与常值道路的定义逐点比较，得
$$f\circ(\alpha*\beta)=(f\circ\alpha)*(f\circ\beta),\qquad f\circ e_x=e_{f(x)}.$$
所以 $\Pi_1(f)$ 保持复合与恒等态射，是函子。由 $\mathrm{id}_X\circ\alpha=\alpha$ 和 $(g\circ f)\circ\alpha=g\circ(f\circ\alpha)$ 得到其余两个等式。

> 续见 proofs/imp.fundamental-groupoid-functor.3.md
