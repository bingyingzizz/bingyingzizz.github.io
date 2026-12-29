# 用逆元构造逆置换，再比较两种核
`imp.action-permutations` · 推出 · strong 边 · 根 `../`

`def.group-action` 群作用 + `def.permutation-group` 置换群与对称群 + `def.group-hom` 群同态 + `def.stabilizer` 稳定子 + `lem.group-hom-injective` 群同态的单射判据 → `prop.action-permutations` 群作用与置换表示

作用公理给出 $\rho(e)=\operatorname{id}_X$ 和 $\rho(gh)=\rho(g)\circ\rho(h)$。取 $h=g^{-1}$ 并交换两者可知 $\rho(g^{-1})$ 是 $\rho(g)$ 的双侧逆，故每个 $\rho(g)$ 的确是置换。反过来，给定群同态，令 $g\cdot x=\rho(g)(x)$。同态保单位元和乘法恰好给出两条作用公理。两次构造逐点互逆。又 $\rho(g)$ 为恒等置换当且仅当 $g$ 固定每一点，即属于所有稳定子的交。由群同态的单射判据即得最后的等价关系。

> 给定 $G$ 在 $X$ 上的左作用等价于给定群同态 $\rho:G\to\operatorname{Sym}(X)$，对应关系是 $\rho(g)(x)=g\cdot x$。在此对应下，作用的核就是 $\ker\rho$，故作用忠实当且仅当 $\rho$ 为单射。
