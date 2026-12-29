# 上、下极限（滤子/网）　`def.limsup-filter`　·　说明
根 `../`

内层上确界是函数在相应成员上取值的最小上界，下确界是最大下界。滤子基的化简和由指标尾集得到的网公式见 `prop.limsup-filter-basis`。滤子必须不含空集；空集上的伪滤子不用于这个定义。上下极限可以相异，也可以取无穷值。例如实数列 $(-1)^n$ 的上、下极限分别为 $1$ 和 $-1$，并不收敛。这里的值域有序且具有上述确界；一般无序拓扑空间中的收敛不能直接拿上下确界来定义。

**数列与网。** 取 $X=\mathbb N$ 与自然数的尾滤子，得到数列的上、下极限 `def.limsup-liminf`；与数列尾部上、下确界公式的比较证明见 `prop.limsup-sequence-filter-specialization`。

**函数在一点的上下极限。** 去心邻域、左右单侧邻域、无穷远方向的滤子给出函数的上、下极限，见 `def.limsup-function` 及 `prop.limsup-function-filter-specialization`。Dini 导数、连续半径的平均值、整函数增长阶等都采用这些单侧或无穷方向的上下极限。
