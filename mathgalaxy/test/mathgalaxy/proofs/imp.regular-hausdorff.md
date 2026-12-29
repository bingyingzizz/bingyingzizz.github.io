# 把其中一点看作单点闭集
`imp.regular-hausdorff` · 推出 · strong 边 · 根 `../`

`def.regular-space` 正则空间 → `def.hausdorff` Hausdorff 空间

设 $X$ 是正则空间，$x\ne y$。由 $T_{1}$，$\{y\}$ 是闭集，且 $x\notin\{y\}$。由 $T_{3}$，存在不交开集 $U,V$，使 $x\in U$ 且 $\{y\}\subseteq V$。它们分别是 $x,y$ 的不交开邻域，故 $X$ 是 Hausdorff 空间。

**单点闭不能省去。** 两点集取平凡拓扑时，闭集只有空集和全集，需要与点分离的闭集只有空集，所以它满足 $T_{3}$。但每个非空开集都含两个点，故它既不满足 $T_{1}$，也不是 Hausdorff 空间。

> 单点闭让点与闭集的分离条件适用于两个不同点。
