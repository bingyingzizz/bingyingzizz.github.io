# 在八阶二面体群中计算反射的共轭
`imp.normality-not-transitive` · 推出 · strong 边 · 根 `../`

`prop.dihedral-normal-form` 二面体群的正规形 + `def.normal-subgroup` 正规子群 + `lem.index-two-subgroup-normal` 指数为二的子群正规 + `thm.lagrange` Lagrange 定理 + `prop.generated-subgroup` 生成子群的最小性与有限积刻画 → `ex.normality-not-transitive` 正规性不具有传递性

由二面体群的正规形及关系 $r^4=s^2=1$ 和 $srs=r^{-1}$，有 $sr^2=r^2s$，故 $K=\{1,s,r^2,r^2s\}$。事实上，利用上述关系可将任意生成元及其逆元的乘积化为这四个元素之一，四者由正规形互异，故按生成子群的有限积刻画，$K$ 是四阶子群。$H=\{1,s\}$ 是二阶子群，且 $|D_4|=8$。由 Lagrange 定理， $[K:H]=[D_4:K]=2$，由指数为二的子群正规知 $H\trianglelefteq K$、$K\trianglelefteq D_4$。然而 $rsr^{-1}=r^2s\notin H$，故 $H$ 在 $D_4$ 中不正规。$\square$
