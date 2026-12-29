# 仿射公式、分部积分与对参数求导
`imp.fourier-transform-rules` · 推出 · strong 边 · 根 `../`

`prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `lem.schwartz-integration-by-parts` Schwartz 函数在全实轴上的分部积分 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `prop.fourier-transform-rules` Fourier 变换的运算规则

**(5) 乘以坐标函数。** 令 $h(x,\xi)=f(x)e^{-2\pi ix\xi}$。$\partial_\xi h=-2\pi ixf(x)e^{-2\pi ix\xi}$ 处处存在（由 `prop.exp-properties` 沿实参数求导），且 $|\partial_\xi h|\le2\pi|x||f(x)|=:G(x)$，$G\in L^1$ 与 $\xi$ 无关（$xf\in\mathcal S$，取其变换在零频处的绝对收敛性）。对每个 $\xi$，$h(\cdot,\xi)$ 绝对可积。对每个正整数 $N$，

> 续见 proofs/imp.fourier-transform-rules.5.md
