# 将带参数映射看成标准拓扑上的层
`imp.topos-cartesian-closed` · 推出 · strong 边 · 根 `../`

`def.cartesian-closed-category` 笛卡尔闭范畴 + `prop.sheaf-colimits-universal` 层范畴的余极限万有 + `thm.giraud` Giraud 定理 + `prop.topos-sheaf-limits` 拓扑斯上的层即保极限的预层 + `lem.yoneda` 米田引理 → `prop.topos-cartesian-closed` Grothendieck 拓扑斯是笛卡尔闭范畴

由 Giraud 定理可在小景上的层范畴中计算。小余极限万有，沿 $X\to\mathbf1$ 拉回即与 $X$ 作积，故 $Z\mapsto Z\times X$ 保小余极限。于是 $Z\mapsto\operatorname{Hom}(Z\times X,Y)$ 把小余极限变成极限。由标准拓扑的层判据，这是层，故由 Giraud 定理的可表示性条件，它由某个 $Y^X$ 表示。改变 $Y$ 时，后复合给出这些预层间的自然变换，由米田引理唯一诱导指数对象间的箭头，并保持恒等和复合。这就构造了右伴随。
