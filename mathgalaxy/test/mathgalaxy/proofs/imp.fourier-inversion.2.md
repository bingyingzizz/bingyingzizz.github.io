# Gauss 正则化与控制收敛
`imp.fourier-inversion` · 推出 · strong 边 · 根 `../`

`prop.fourier-gaussian-regularization` Gauss 卷积的频率积分公式 + `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.dct` 控制收敛定理 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.fourier-inversion` Fourier 反演公式

由 `thm.fourier-transform-schwartz-to-schwartz` 与 `lem.schwartz-integrable-bounded`，$\hat f\in L^1$。对 $t\ge0$，指数级数给出 $e^t\ge1$，由 `prop.exp-properties` 得 $0<e^{-t}=1/e^t\le1$。又由 `prop.complex-exp-polar`，$|e^{2\pi ix\xi}|=1$。因此
$$|\hat f(\xi)e^{-\pi\delta\xi^2}e^{2\pi ix\xi}|\le|\hat f(\xi)|.$$
这个控制也保证反演积分绝对收敛。任取正数列 $\delta_j\to0$，由指数函数连续性，

> 续见 proofs/imp.fourier-inversion.3.md
