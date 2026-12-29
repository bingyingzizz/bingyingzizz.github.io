# 邻域范围生成滤子并约简确界
`imp.limsup-function-filter-specialization` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.limsup-function` 函数的上、下极限 + `prop.limsup-filter-basis` 上下极限可沿滤子基计算 + `def.filter` 滤子 + `def.limit-point` 聚点 → `prop.limsup-function-filter-specialization` 函数上下极限是邻域滤子特例

所以每种相应族 $\mathcal A$ 都由非空集组成，且任意两成员有共同包含于其交的成员。由 `def.filter`，所有包含某个成员的 $E$ 的子集构成滤子 $\mathcal F_\mathcal A$，且 $\mathcal A$ 为其滤子基。按照 `def.limsup-filter` 与 `prop.limsup-filter-basis`，沿 $\mathcal F_\mathcal A$ 的两层确界公式只须在外层遍历 $\mathcal A$。分别代入上述范围，恰好得到 `def.limsup-function` 中的双侧、单侧及无穷远公式。这里没有从空邻域生成滤子的情形。
