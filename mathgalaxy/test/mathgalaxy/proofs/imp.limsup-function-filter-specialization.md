# 邻域范围生成滤子并约简确界
`imp.limsup-function-filter-specialization` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.limsup-function` 函数的上、下极限 + `prop.limsup-filter-basis` 上下极限可沿滤子基计算 + `def.filter` 滤子 + `def.limit-point` 聚点 → `prop.limsup-function-filter-specialization` 函数上下极限是邻域滤子特例

对有限趋近点，按 `def.limit-point` 及 `def.limsup-function` 的相应聚点条件，去心邻域范围 $E\cap\{x:0<|x-a|<r\}$ 或单侧的 $E\cap(a,a+r)$、$E\cap(a-r,a)$ 都非空，并且两个半径范围的交等于较小半径的范围。对无穷远方向，相应范围 $E\cap(M,+\infty)$ 或 $E\cap(-\infty,-M)$ 由无界性保证非空，两者的交等于较大 $M$ 对应的范围。

> 续见 proofs/imp.limsup-function-filter-specialization.2.md
