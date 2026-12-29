# 合并两项相位后统一换元
`imp.fourier-affine-modulation` · 推出 · strong 边 · 根 `../`

`prop.schwartz-closed-translation-dilation-modulation` Schwartz 空间对平移、伸缩与调制封闭 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.integral-affine-real-line` 全实轴上的仿射换元 + `prop.exp-properties` 指数函数的加法公式与复导数 → `prop.fourier-affine-modulation` 平移、伸缩与调制的联合 Fourier 公式

先把 $f$ 平移为 $f(\cdot+b)$，再伸缩并调制，由 `prop.schwartz-closed-translation-dilation-modulation` 得 $g\in\mathcal S$。令 $\eta=(\xi+c)/a$。由 `prop.fourier-transform-well-defined`，$H(u)=f(u)e^{-2\pi iu\eta}$ 连续可积。用 `prop.exp-properties` 合并相位，得
$$g(x)e^{-2\pi ix\xi}=f(ax+b)e^{-2\pi ix(\xi+c)}=e^{2\pi ib\eta}H(ax+b).$$
对 $H$ 用 `lem.integral-affine-real-line` 作 $u=ax+b$ 的换元，积分得 $e^{2\pi ib\eta}a^{-1}\hat f(\eta)$。
