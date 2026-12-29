# 把道路拼接的算律译成群胚公理
`imp.fundamental-groupoid-functor` · 推出 · strong 边 · 根 `../`

`lem.path-product` 道路拼接的算律 + `def.fundamental-groupoid` 基本群胚 + `def.path-concatenation` 道路拼接 + `def.path-homotopy` 道路同伦 + `def.groupoid` 群胚 + `def.functor` 函子 + `prop.pi1-group` π₁ 是群 → `prop.fundamental-groupoid-functor` 基本群胚的函子性

**顶点群。** 从 $x_0$ 到自身的道路就是以 $x_0$ 为基点的闭道路，两边取的都是道路同伦类，故两个集合相同。由 `prop.pi1-group`，它按拼接成群，而 $[\beta]\circ[\alpha]=[\alpha*\beta]=[\alpha][\beta]$。记 $\iota([\alpha])=[\alpha]^{-1}$，则
$$\iota([\alpha][\beta])=[\beta]^{-1}[\alpha]^{-1}=[\alpha]^{-1}\circ[\beta]^{-1}=\iota([\alpha])\circ\iota([\beta]).$$
取逆是双射，因而 $\iota$ 是群同构。
