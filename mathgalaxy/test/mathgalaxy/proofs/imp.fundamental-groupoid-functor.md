# 把道路拼接的算律译成群胚公理
`imp.fundamental-groupoid-functor` · 推出 · strong 边 · 根 `../`

`lem.path-product` 道路拼接的算律 + `def.fundamental-groupoid` 基本群胚 + `def.path-concatenation` 道路拼接 + `def.path-homotopy` 道路同伦 + `def.groupoid` 群胚 + `def.functor` 函子 + `prop.pi1-group` π₁ 是群 → `prop.fundamental-groupoid-functor` 基本群胚的函子性

**群胚公理。** 设 $\alpha,\beta,\gamma$ 是依次首尾相接的道路。由 `lem.path-product` 的第 1 条，$[\alpha*\beta]$ 只依赖 $[\alpha]$ 和 $[\beta]$，故复合良定义。由第 2 条，
$$[\gamma]\circ([\beta]\circ[\alpha])=[(\alpha*\beta)*\gamma]=[\alpha*(\beta*\gamma)]=([\gamma]\circ[\beta])\circ[\alpha].$$
第 3 条说明常值道路的类是恒等态射。第 4 条说明 $[\bar\alpha]$ 是 $[\alpha]$ 的双侧逆。所以 $\Pi_1(X)$ 满足 `def.groupoid` 的条件。

> 续见 proofs/imp.fundamental-groupoid-functor.2.md
