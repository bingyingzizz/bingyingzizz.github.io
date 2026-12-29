# 球示性函数的控制收敛
`imp.dct-average-continuous` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `def.average-operator` 平均算子 Aᵣ + `def.locally-integrable` 局部可积 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `lem.average-continuous` 平均算子联合连续

$\chi_{B(x_k,r_k)}(y) \longrightarrow \chi_{B(x_0,r_0)}(y) \qquad \text{a.e. } y .$

**③ 选取统一的可积控制函数，应用控制收敛定理。** $k$ 充分大时 $r_k < r_0 + 1/2$、$|x_k - x_0| < 1/2$，于是 $B(x_k, r_k) \subseteq B(x_0, r_0+1)$，从而

$|\chi_{B(x_k,r_k)}(y) - \chi_{B(x_0,r_0)}(y)|\,|f(y)| \le \chi_{B(x_0, r_0+1)}(y)\,|f(y)| \in L^1 .$

> 续见 proofs/imp.dct-average-continuous.6.md
