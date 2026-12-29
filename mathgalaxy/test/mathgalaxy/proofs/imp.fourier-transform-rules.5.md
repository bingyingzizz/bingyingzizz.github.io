# 仿射公式、分部积分与对参数求导
`imp.fourier-transform-rules` · 推出 · strong 边 · 根 `../`

`prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `lem.schwartz-integration-by-parts` Schwartz 函数在全实轴上的分部积分 + `thm.differentiate-under-integral` 交换极限/导数与积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `prop.fourier-transform-rules` Fourier 变换的运算规则

`thm.differentiate-under-integral`(b) 在 $[-N,N]$ 上给出 $\hat f$ 在 $(-N,N)$ 可微，$N$ 任意，所以 $\hat f$ 处处可微且 $\hat f'(\xi)=\int-2\pi ixf(x)e^{-2\pi ix\xi}dx=\widehat{-2\pi i\,xf}(\xi)$。∎
