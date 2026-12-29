# 用平均值公式把最大模传播到整个连通区域
`imp.max-modulus` · 推出 · strong 边 · 根 `../`

`prop.holomorphic-mean-value` 全纯函数的平均值公式 + `thm.cauchy-riemann` Cauchy–Riemann 方程 + `thm.evt` 最值定理 → `thm.max-modulus` 最大模原理

若区域有界，闭包紧，连续延拓的模由极值定理在闭包上取到最大值。若函数非常数，上述论证排除了内部点，故最大值在边界取到。常数情形结论直接成立。若内部无零点，则 $1/f$ 全纯，$|f|$ 的内部最小值将给出 $|1/f|$ 的内部最大值，故也只能出现在常数情形。
