# 由变换规则得到常微分方程，以 Gauss 积分确定常数
`imp.gaussian-fixed-by-fourier` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `prop.gaussian-integral` Gauss 积分 + `thm.derivative-rules` 求导法则 + `prop.exp-properties` 指数函数的加法公式与复导数 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 → `thm.gaussian-fixed-by-fourier` Gauss 函数的 Fourier 自对偶

$$\frac{d}{d\xi}\hat f(\xi)=\widehat{-2\pi ixf}(\xi)=i\widehat{f^\prime}(\xi)=i(2\pi i\xi)\hat f(\xi)=-2\pi\xi\hat f(\xi).$$
$u(\xi)=\hat f(\xi)e^{\pi\xi^2}$ 可微，$u'=(\hat f'+2\pi\xi\hat f)e^{\pi\xi^2}=0$（乘积法则，实部、虚部分别）。由 `cor.constant-iff-zero-derivative`，$\operatorname{Re}u,\operatorname{Im}u$ 为常数，

> 续见 proofs/imp.gaussian-fixed-by-fourier.3.md
