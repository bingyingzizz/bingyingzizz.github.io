# Hausdorff 空间是反射子范畴　`prop.hausdorff-reflective`　·　说明
根 `../`

关系 $\sim$ 不能换成“两点没有不交的开邻域”，后者未必传递。例如在 $X=\{a,b,c\}$ 上取拓扑 $\{\emptyset,\{a\},\{b\},\{a,b\},X\}$。点 $c$ 只有全空间这一个开邻域，故它和 $a$、$b$ 都不能用不交开邻域分离。但 $\{a\}$ 与 $\{b\}$ 本身就是不交开集。

只要求商满足 $T_0$ 时，合并的点更少，见 `prop.kolmogorov-quotient`。
