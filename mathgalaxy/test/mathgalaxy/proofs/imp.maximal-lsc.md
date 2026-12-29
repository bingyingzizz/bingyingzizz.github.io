# 将严格上水平集写为开集的并
`imp.maximal-lsc` · 推出 · strong 边 · 根 `../`

`lem.average-continuous` 平均算子联合连续 + `def.maximal-function` 极大函数 + `def.lower-semicontinuous` 下半连续函数 + `prop.lsc-borel-measurable` 下半连续函数 Borel 可测 → `prop.maximal-lsc` 极大函数的下半连续性

对每个实数 $a$，由上确界定义有 $\{Hf>a\}=\bigcup_{r>0}\{A_r|f|>a\}$。各项由固定半径的连续性为开集，因此任意并也开，即下半连续。由下半连续函数的 Borel 可测性即得结论。
