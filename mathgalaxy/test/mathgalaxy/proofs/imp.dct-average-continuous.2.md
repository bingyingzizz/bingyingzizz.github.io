# 球示性函数的控制收敛
`imp.dct-average-continuous` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `def.average-operator` 平均算子 Aᵣ + `def.locally-integrable` 局部可积 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `lem.average-continuous` 平均算子联合连续

第二段是「有界系数趋于 $0$ 乘以一个固定常数」，不用定理；第一段要证 $\int (\chi_{B(x_k,r_k)} - \chi_{B(x_0,r_0)}) f \to 0$。$f$ 只在 $L^1_{loc}$ 里、没有连续性可用，这里使用控制收敛定理交换极限与积分。

> 续见 proofs/imp.dct-average-continuous.3.md
