# 分别计算对象集、态射集和每个 Hom 集
`imp.small-sets-category-size` · 推出 · strong 边 · 根 `../`

`prop.universe-closure` 小集合的封闭性 + `thm.noself` 无自属集合 → `prop.small-sets-category-size` 集合范畴的大小

固定 $X,Y\in U$。由 `prop.universe-closure`，$\operatorname{Hom}(X,Y)=Y^X\in U$，这给出局部小性。所有对象组成的集合恰好是 $U$，而 `thm.noself` 给出 $U\notin U$，所以整个范畴不小。

若 $U\in V$，对象集已经是 $V$-小的。将每条态射编码为三元组 $(X,Y,f)$，保留源与靶。由 $f\in Y^X\in U$ 及传递性可知 $f\in U$。故全体态射构成 $(U\times U)\times U$ 的子集。在 $V$ 中应用同一封闭性，得态射集也是 $V$-小的。
