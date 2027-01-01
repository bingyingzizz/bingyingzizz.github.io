# 逐对象泛性质组装自然变换
`imp.functor-category-pointwise-limits` · 推出 · strong 边 · 根 `../`

`def.functor-category` 函子范畴 + `def.limit` 极限/余极限 + `def.natural-transformation` 自然变换 + `prop.limit-cone-unique` 极限锥之间的唯一同构 → `thm.functor-category-pointwise-limits` 函子范畴的逐对象极限与余极限

若 $q_j:K\to F(j)$ 为另一个锥，逐对象的泛性质给出唯一 $h_X:K(X)\to L(X)$，使 $p_{j,X}h_X=q_{j,X}$。对 $u:X\to Y$，两个复合 $L(u)h_X$ 与 $h_YK(u)$ 后接各 $p_{j,Y}$ 相同，故相等。于是 $h$ 自然且是唯一的锥分解。这个锥为极限，求值给出所选的逐对象极限锥。余极限情形对偶，在 $\mathcal D^{\mathrm{op}}$ 与 $\mathcal C^{\mathrm{op}}$、$J^{\mathrm{op}}$ 上应用同一论证。若只讨论某一固定形状且所有逐对象极限或余极限存在，证明不需要其他形状的极限或余极限。
