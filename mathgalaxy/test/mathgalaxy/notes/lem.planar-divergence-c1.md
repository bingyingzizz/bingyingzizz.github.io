# 正则连续可导边界的平面散度公式　`lem.planar-divergence-c1`　·　说明
根 `../`

**光滑边界的特例。** 若边界进一步光滑，使 $M=\overline\Omega$ 成为按平面标准定向的紧致光滑带边流形，则可以应用 `thm.divergence-theorem`，取欧氏度量与光滑向量场 $X=(x/2,y/2)$，有 $\operatorname{div}X=1$。在正向边界上，外法向量与弧长元满足 $N\,ds=(dy,-dx)$，故边界通量为 $\frac12\int_{\partial\Omega}(x\,dy-y\,dx)$，体积分为区域面积。仅 $C^1$ 边界未必满足该光滑流形版本的假设，因此本条较广的 $C^1$ 证明仍独立保留。
