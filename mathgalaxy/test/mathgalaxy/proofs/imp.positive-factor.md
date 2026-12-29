# 把坐标变换后的标准内积拉回
`imp.positive-factor` · 推出 · strong 边 · 根 `../`

`prop.positive-square-root` 半正定平方根的存在与唯一性 + `prop.inner-induced-metric` 内积诱导范数与距离 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `def.seminorm` 半范数 → `prop.positive-factor` 正定矩阵的分解与内积刻画

取半正定平方根 $B=\sqrt H$，则 $B^{\dagger}B=B^2=H$。正定时 $Bx=0$ 会给出 $x^{\dagger}Hx=0$，故核为零，由方阵可逆的核判据知 $B$ 可逆。反之有分解时，$y^{\dagger}Hx=(By)^{\dagger}Bx$ 满足第一变元线性与共轭对称性。若 $B$ 可逆，$x\ne0$ 时 $\|Bx\|^2>0$，故得到内积。内积诱导范数，而该范数在非零向量上为正，平方后得到正定性。

不要求可逆时，$x^{\dagger}Hx=\|Bx\|^2\ge0$，且 $\|Bx\|$ 的绝对齐次性与三角不等式由线性和标准范数直接得到，因此它是半范数。
