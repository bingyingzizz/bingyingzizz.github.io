# 仿射公式、分部积分与对参数求导
`imp.fourier-transform-rules` · 推出 · strong 边 · 根 `../`

`prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `lem.schwartz-integration-by-parts` Schwartz 函数在全实轴上的分部积分 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `prop.fourier-transform-rules` Fourier 变换的运算规则

**(1)–(3) 平移、调制与伸缩。** 在 `prop.fourier-affine-modulation` 中依次取 $(a,b,c)=(1,h,0),(1,0,h),(\delta,0,0)$。对应的频率 $(\xi+c)/a$ 依次为 $\xi,\xi+h,\xi/\delta$，积分前的因子依次为 $e^{2\pi ih\xi},1,\delta^{-1}$。

> 续见 proofs/imp.fourier-transform-rules.2.md
