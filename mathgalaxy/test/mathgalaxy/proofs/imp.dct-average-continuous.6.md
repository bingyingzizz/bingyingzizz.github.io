# 球示性函数的控制收敛
`imp.dct-average-continuous` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `def.average-operator` 平均算子 Aᵣ + `def.locally-integrable` 局部可积 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrable-domination` 可积控制判据 → `lem.average-continuous` 平均算子联合连续

由 `prop.integrable-domination`，差的被积函数可积。由**控制收敛定理**（若为复值，亦可分别应用于实部和虚部）得第一段积分趋于 $0$；再乘上有界系数 $1/m(B(x_k,r_k)) \to 1/m(B(x_0,r_0)) > 0$，两段合起来即 $A_{r_k}f(x_k) \to A_{r_0}f(x_0)$。∎

> 球的体积随半径连续变化，因此球面是零测集。控制收敛定理只需球外和球内的逐点判断，无须假定 $f$ 本身连续。
