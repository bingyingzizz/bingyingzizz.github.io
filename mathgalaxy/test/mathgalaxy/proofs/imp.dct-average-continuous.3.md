# 球示性函数的控制收敛
`imp.dct-average-continuous` · 推出 · strong 边 · 根 `../`

`thm.dct` 控制收敛定理 + `prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `def.average-operator` 平均算子 Aᵣ + `def.locally-integrable` 局部可积 + `prop.L1-vector-space` L¹ 是向量空间 + `def.integral-complex` 复函数的积分 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `lem.average-continuous` 平均算子联合连续

**② 被积函数几乎处处收敛。** 设 $y \notin \partial B(x_0,r_0)$（球面夹在略大与略小的同心球之间，体积差可任意小，故为零测集）。若 $|y - x_0| < r_0$，取 $\varepsilon = r_0 - |y - x_0| > 0$，则当 $|x_k - x_0| < \varepsilon/2$、$|r_k - r_0| < \varepsilon/2$ 时 $|y - x_k| < r_k$，两侧示性函数都等于 $1$；若 $|y - x_0| > r_0$，改取 $\varepsilon=|y-x_0|-r_0>0$，同样控制中心和半径的

> 续见 proofs/imp.dct-average-continuous.4.md
