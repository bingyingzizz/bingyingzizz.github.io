# 局部满给出右消去；反向用像上的余核对
`imp.sheaf-epi-criterion` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `thm.sheafification` 层化 + `prop.cech-properties` Čech 函子的性质 + `def.cech-functor` Čech 函子 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.fibered-product` 纤维积 / 纤维余积 + `def.mono` 单态射与满态射 → `prop.sheaf-epi-criterion` 满态射的局部判据

于是对 $s \in G(X)$，它的两份拷贝 $x, y \in P(X)$ 在 $P^{\sharp} = \widehat{H}\widehat{H}P$ 中有相同的像。$\widehat{H}P$ 分离，所以 $\widehat{H}P \to \widehat{H}\widehat{H}P$ 单（`prop.cech-properties`），从而 $x, y$ 在 $\widehat{H}P(X) = \varinjlim_{R \in J(X)} \operatorname{Hom}(R, P)$ 中已经相等，即存在覆盖筛 $R$，使对每个 $g \in R$ 有 $g^{*}x = g^{*}y$。按推出的描述，这说明 $g^{*}s \in I$。$R$ 包含某个覆盖族 $(X_{i} \to X)$ 生成的筛，该族即为所求。$\blacksquare$
