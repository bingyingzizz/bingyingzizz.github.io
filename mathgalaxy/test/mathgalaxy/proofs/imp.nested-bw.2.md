# 闭区间套定理 $\implies$ Bolzano–Weierstrass
`imp.nested-bw` · 推出 · strong 边 · 根 `../`

`lem.nested-intervals` 闭区间套定理 + `prop.limit-point-sequence` 集合聚点的数列刻画 → `thm.bolzano-weierstrass` Bolzano–Weierstrass 定理

于是 $x_{n_k}$ 与 $x$ 同属 $I_k$，而 $\operatorname{diam}(I_k) = 2M/2^{k} \to 0$，故 $|x_{n_k} - x| \le 2M / 2^{k} \to 0$，即 $x_{n_k} \to x$。

对有界无限集同样二分，每步保留含无穷多个不同点的半区间。交点的每个邻域都包含某个这样的区间，因而含有异于它的集合点。反过来，若有界列的项集无限，取它的聚点，由集合聚点的数列刻画得到收敛子列；若项集有限，则某项出现无穷次，可取常值子列。

对于 $\mathbb R^n$ 中的有界列，依次对每个坐标抽取收敛子列。有限步后各坐标同时收敛，坐标差的平方和趋于零，故所得子列收敛。
