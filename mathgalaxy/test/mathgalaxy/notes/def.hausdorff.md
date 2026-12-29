# Hausdorff 空间　`def.hausdorff`　·　说明
根 `../`

网的极限唯一性刻画见 `prop.hausdorff-net-unique`。

若 $T_3,T_{3.5},T_4$ 分别只表示相应的分离条件，均不预设 $T_1$，则它们本身都不推出 Hausdorff 性。两点集取平凡拓扑时，非空闭集只有全空间，这些条件平凡成立，但两点不能分开。正则、完全正则和正规空间的定义在相应条件外还要求 $T_1$。

**两种商的区别。** Sierpiński 空间已满足 $T_0$，故 Kolmogorov 商保留两个点。但其中任意两个非空开集都相交。若连续映射把两点送到 Hausdorff 空间中的不同点，拉回不交开邻域就会得到矛盾。因此它的 Hausdorff 反射只有一个点，见 `prop.hausdorff-reflective`。
