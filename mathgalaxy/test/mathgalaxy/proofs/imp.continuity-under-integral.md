# 沿任意参数序列用控制收敛定理
`imp.continuity-under-integral` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `thm.heine-function-limit` 函数极限的 Heine 判据 + `prop.measure-basic` 测度的基本性质 + `def.integral-complex` 复函数的积分 → `thm.continuity-under-integral` 积分号下取极限与参数连续性

固定 $t_0\in[a,b]$。在区间内任取 $t_n\ne t_0$ 且 $t_n\to t_0$。对复值极限分别用实部和虚部各自的实值序列判据，端点处参数只从区间内趋近。

在本定理的假设下，先取该序列各项控制例外零集与逐点收敛例外零集的可数并，得一个可测零集。在其补集上 $f(\cdot,t_n)$ 逐点收敛到 $f(\cdot,t_0)$，其模受同一个可积函数控制。由控制收敛定理，$F(t_n)\to F(t_0)$，故 $F$ 在 $t_0$ 连续。
