# 球示性函数的控制收敛
`imp.dct-average-continuous` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `def.average-operator` 平均算子 Aᵣ + `def.locally-integrable` 局部可积 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `lem.average-continuous` 平均算子联合连续

**① 分解差值。** 取任意 $(r_k,x_k)\to(r_0,x_0)$，其中半径均为正。由球体积的缩放公式 `prop.ball-volume-scaling`，半径为 $r$ 的球体积是单位球体积的 $r^n$ 倍，所以倒数在正半径处连续。把 $A_{r}f(x) - A_{r_0}f(x_0)$ 按球拆成

$\frac{1}{m(B(x,r))}\int \bigl(\chi_{B(x,r)} - \chi_{B(x_0,r_0)}\bigr) f + \Bigl(\frac{1}{m(B(x,r))} - \frac{1}{m(B(x_0,r_0))}\Bigr) \int_{B(x_0,r_0)} f .$

> 续见 proofs/imp.dct-average-continuous.2.md
