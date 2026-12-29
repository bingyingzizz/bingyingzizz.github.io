# 由变换规则得到常微分方程，以 Gauss 积分确定常数
`imp.gaussian-fixed-by-fourier` · 推出 · strong 边 · 根 `../`

`def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `prop.gaussian-schwartz` Gauss 函数属于 Schwartz 空间 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `prop.gaussian-integral` Gauss 积分 + `thm.derivative-rules` 求导法则 + `prop.exp-properties` 指数函数的加法公式与复导数 + `cor.constant-iff-zero-derivative` 导数为零 ⟺ 常函数 → `thm.gaussian-fixed-by-fourier` Gauss 函数的 Fourier 自对偶

令 $f(x)=e^{-\pi x^2}$。由 `prop.gaussian-schwartz`，$f\in\mathcal S$。由 `prop.exp-properties` 与 `thm.derivative-rules`，$f^\prime(x)=-2\pi xf(x)$。将 `prop.fourier-transform-rules` 的乘坐标公式和求导公式依次应用于 $f$，由 `def.fourier-transform-schwartz` 的积分定义提出常数，得


> 续见 proofs/imp.gaussian-fixed-by-fourier.2.md
