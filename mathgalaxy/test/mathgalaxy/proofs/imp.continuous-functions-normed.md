# 逐点验证后取上确界
`imp.continuous-functions-normed` · 推出 · strong 边 · 根 `../`

`def.banach-ab-group` Banach 阿贝尔群 + `def.semi-normed-ab-group` 半范数阿贝尔群 + `prop.stone-clopen-refinement` Stone 空间的闭开加细 → `prop.continuous-functions-normed` 连续函数空间的范数

空空间的结论直接成立。设 $S$ 非空。由 `def.semi-normed-ab-group` 的三角不等式交换两点即得反三角不等式，因而半范数是连续的，所以 $x\mapsto\lVert f(x)\rVert$ 在紧空间上有界。逐点使用零元、取负和三角不等式的公理，再取上确界，就得到半范数。若系数群的范数分离点，则上确界为零迫使函数处处为零。

> 续见 proofs/imp.continuous-functions-normed.2.md
