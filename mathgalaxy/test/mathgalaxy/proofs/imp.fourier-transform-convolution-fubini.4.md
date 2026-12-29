# 由绝对可积性换序，再用平移公式
`imp.fourier-transform-convolution-fubini` · 推出 · strong 边 · 根 `../`

`prop.convolution-schwartz-closed` Schwartz 函数的卷积仍是 Schwartz 函数 + `thm.tonelli` Tonelli 定理 + `thm.fubini-tonelli` Fubini 定理 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `lem.integral-affine-real-line` 全实轴上的仿射换元 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `cor.borel-product` 可数积的 Borel 代数 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 → `thm.fourier-transform-convolution` 卷积的 Fourier 变换是变换之积

由 Fubini 定理交换次序。内层是 $g(\cdot-t)$ 的 Fourier 变换，由 `prop.fourier-affine-modulation` 取 $a=1,b=-t,c=0$，
$$\widehat{f*g}(\xi)=\int f(t)\left(\int g(x-t)e^{-2\pi ix\xi}\,dx\right)dt
=\int f(t)e^{-2\pi it\xi}\hat g(\xi)\,dt=\hat f(\xi)\hat g(\xi).$$
