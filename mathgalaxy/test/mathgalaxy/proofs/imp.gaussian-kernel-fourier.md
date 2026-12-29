# 由标准 Gauss 的自对偶性和伸缩公式计算
`imp.gaussian-kernel-fourier` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `thm.gaussian-fixed-by-fourier` Gauss 函数的 Fourier 自对偶 + `prop.fourier-transform-rules` Fourier 变换的运算规则 → `cor.gaussian-kernel-fourier` Gauss 核的 Fourier 变换

令 $f(x)=e^{-\pi x^2}$，$a=\delta^{-1/2}>0$。由 `prop.gaussian-schwartz`，$K_\delta(x)=a f(ax)$ 属于 $\mathcal S$。由 `def.fourier-transform-schwartz` 提出常数，再用 `prop.fourier-transform-rules` 的伸缩公式及 `thm.gaussian-fixed-by-fourier`，得到
$$\widehat{K_\delta}(\xi)=a\,a^{-1}\hat f(\xi/a)=f(\sqrt\delta\,\xi)=e^{-\pi\delta\xi^2}.$$
