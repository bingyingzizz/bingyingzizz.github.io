# 对平移后的函数用 Fourier 乘法公式
`imp.fourier-gaussian-regularization` · 推出 · strong 边 · 根 `../`

`cor.gaussian-kernel-fourier` Gauss 核的 Fourier 变换 + `prop.fourier-multiplication-formula` Fourier 变换的双线性配对公式（乘法公式） + `prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式 + `lem.integral-affine-real-line` 全实轴上的仿射换元 → `prop.fourier-gaussian-regularization` Gauss 卷积的频率积分公式

令 $G_\delta(\xi)=e^{-\pi\delta\xi^2}$。由 `cor.gaussian-kernel-fourier`，
$$K_{1/\delta}=\sqrt\delta\,G_\delta\in\mathcal S,\qquad\widehat{K_{1/\delta}}(y)=e^{-\pi y^2/\delta}=\sqrt\delta\,K_\delta(y).$$
固定 $x$，由 `prop.fourier-affine-modulation`，$F(y)=f(x+y)$ 属于 Schwartz 空间。对 $F,K_{1/\delta}$ 用 `prop.fourier-multiplication-formula`，并约去 $\sqrt\delta$，得到绝对收敛的等式


> 续见 proofs/imp.fourier-gaussian-regularization.2.md
