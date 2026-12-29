# Gauss 正则化与控制收敛
`imp.fourier-inversion` · 推出 · strong 边 · 根 `../`

`prop.fourier-gaussian-regularization` Gauss 卷积的频率积分公式 + `cor.approximate-identity-schwartz` Gauss 核卷积的一致逼近 + `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `thm.dct` 控制收敛定理 + `prop.complex-exp-polar` 复指数的极坐标表示与周期 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.fourier-inversion` Fourier 反演公式

固定 $x$，令 `prop.fourier-gaussian-regularization` 中的 $\delta\downarrow0$。由 `cor.approximate-identity-schwartz`，$\sup_x|(f*K_\delta)(x)-f(x)|\to0$，故等式左边趋于 $f(x)$。

> 续见 proofs/imp.fourier-inversion.2.md
