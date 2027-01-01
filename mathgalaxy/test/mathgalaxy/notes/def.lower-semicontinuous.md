# 下半连续函数　`def.lower-semicontinuous`　·　说明
根 `../`

允许扩充实值。与普通连续不同，下半连续允许函数值在某点比周围的值低。例如实轴开区间 $(0,1)$ 的示性函数下半连续但在端点不连续。若只用严格下水平集 $\{h<a\}$ 都开，则得到上半连续的对偶定义。

**特例关系。** 将 $X$ 与扩充实数系分别配以各自的 `def.borel`，扩充实数取序拓扑。由 `prop.lsc-borel-measurable` 的既有证明，严格有理上射线的原像是开集，故由 `prop.measurable-level-sets`，下半连续函数是 `def.measurable-function`。这里的特例关系仅指这些 Borel 可测结构，并不声称函数关于任意指定的其他可测结构都可测。
