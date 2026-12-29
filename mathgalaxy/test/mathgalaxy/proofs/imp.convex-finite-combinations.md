# 分离最后一项，对其余权重归一化
`imp.convex-finite-combinations` · 推出 · strong 边 · 根 `../`

`def.convex-set` 凸集 + `def.convex-combination` 凸组合 → `prop.convex-finite-combinations` 凸集的有限凸组合判据

设 $C$ 凸。对凸组合的项数 $n$ 归纳。只有一项时，权重必为一。设结论对 $n-1$ 项成立，取 $x_1,\ldots,x_n\in C$ 及非负实权重 $\lambda_i$，其和为一。记 $t=\lambda_n$。

若 $t=1$，其余权重全为零，所得点是 $x_n$。若 $t<1$，前 $n-1$ 个权重之和为 $1-t>0$，所以由归纳假设有
$$y=\sum_{i=1}^{n-1}\frac{\lambda_i}{1-t}x_i\in C.$$
原来的点是 $(1-t)y+tx_n$，由凸性仍在 $C$ 中。

反过来，对任意 $x,y\in C$ 取权重 $1-t,t$，其中 $0\le t\le1$。两项凸组合都在 $C$ 中，故 $C$ 凸。若 $C$ 为空，两侧的全称条件都成立。
