# Fourier 变换的运算规则　`prop.fourier-transform-rules`　·　说明
根 `../`

⚠️ 规则 4 里的帽子盖在 $f'$ 上，不是 $\hat f$ 的导数：$\hat f$ 的导数由规则 5 给出，对 $f=e^{-\pi x^2}$ 有 $\hat f'(\xi)=-2\pi\xi e^{-\pi\xi^2}$，与 $2\pi i\xi\hat f(\xi)$ 不符。

每条规则中**被取 Fourier 变换**的函数都属于 $\mathcal S(\mathbb R)$（见 `prop.schwartz-closed-translation-dilation-modulation` 与 `prop.schwartz-closed-derivative-x`），所以定义它们变换的积分绝对收敛。这里不断言变换后的函数属于 $\mathcal S(\mathbb R)$。
