# 逐次缩小去心邻域并避开有限前缀
`imp.limit-point-sequence` · 推出 · strong 边 · 根 `../`

`def.limit-point` 聚点 + `def.sequence-limit` 数列极限 + `lem.archimedean` Archimedes 性质 → `prop.limit-point-sequence` 集合聚点的数列刻画

若 $x$ 是聚点，对每个正整数 $n$ 取 $s_n\in S$ 使 $0<|s_n-x|<1/n$。由阿基米德性质 $1/n\to0$，故 $s_n\to x$。反之，若这样的避开 $x$ 的数列趋于 $x$，任意去心邻域均含其尾项，故 $x$ 是聚点。若 $S$ 为项集，每次还可把半径缩到小于上一选中下标及其之前各项到 $x$ 的所有正距离，故新项只能出现在更大的下标。反向取常数列，其唯一子列极限不是单点项集的聚点。
