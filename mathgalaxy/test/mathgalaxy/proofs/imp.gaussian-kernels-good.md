# 用零频处的取值计算总质量，再比较两个尺度的核来控制尾部
`imp.gaussian-kernels-good` · 推出 · strong 边 · 根 `../`

`cor.gaussian-kernel-fourier` Gauss 核的 Fourier 变换 + `def.fourier-transform-schwartz` Schwartz 函数的 Fourier 变换 + `def.exp-function` 指数函数 + `prop.exp-properties` 指数函数的加法公式与复导数 → `thm.gaussian-kernels-good` Gauss 核是好核

由 `def.exp-function` 的级数和加法公式，$e^s\ge 1+s$ 对 $s\ge0$ 成立，且 $e^{-s}=1/e^s>0$，故 $K_\delta>0$。由 `cor.gaussian-kernel-fourier` 在零频的取值及 `def.fourier-transform-schwartz`，
$$\int_{\mathbb R}K_\delta(x)\,dx=\widehat{K_\delta}(0)=1.$$
固定 $\eta>0$。在 $|x|\ge\eta$ 上比较两个尺度，
$$\frac{K_\delta(x)}{K_{2\delta}(x)}=\sqrt 2\,e^{-\pi x^2/(2\delta)}\le\frac{\sqrt 2}{1+\pi\eta^2/(2\delta)}.$$
右端趋于零，而 $K_{2\delta}$ 的积分也是 $1$，故所求尾积分趋于零。∎
