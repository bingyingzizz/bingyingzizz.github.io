# 对平移后的函数用 Fourier 乘法公式
`imp.fourier-gaussian-regularization` · 推出 · strong 边 · 根 `../`

`cor.gaussian-kernel-fourier` Gauss 核的 Fourier 变换 + `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式） + `prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `lem.integral-affine-real-line` 全实轴上的仿射换元 → `prop.fourier-gaussian-regularization` Gauss 卷积的频率积分公式

$$\int F(y)K_\delta(y)\,dy=\int\widehat F(\xi)G_\delta(\xi)\,d\xi.$$
左边由 `lem.integral-affine-real-line` 取 $t=x+y$，再用核的偶性，得 $\int f(t)K_\delta(x-t)\,dt$。右边取 $a=1,b=x,c=0$，代入 $\widehat F(\xi)=e^{2\pi ix\xi}\hat f(\xi)$ 即得。
