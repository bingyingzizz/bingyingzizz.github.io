# 将求值映射转置并验证自然性
`imp.exponential-adjunction` · 推出 · strong 边 · 根 `../`

`def.power-object` 指数对象 + `def.adjoint` 伴随函子 → `prop.exponential-adjunction` 指数函子的伴随性

对 $u:Y\to Y'$，将 $u\circ\operatorname{ev}_Y$ 转置为 $u^X:Y^X\to(Y')^X$，即 $\operatorname{ev}_{Y'}(u^X\times1)=u\operatorname{ev}_Y$。代入恒等态射和复合态射，转置唯一性分别给出 $(1_Y)^X=1_{Y^X}$ 与 $(vu)^X=v^Xu^X$。所述双射把 $f$ 送到其转置 $\tilde f$，逆映射把 $h$ 送到 $\operatorname{ev}_Y(h\times1)$。对 $a:Z'\to Z$，由求值公式，$uf(a\times1)$ 的转置正是 $u^X\tilde f a$，故双射在两个变量上都自然。
