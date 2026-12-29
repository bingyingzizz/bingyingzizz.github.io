# 归纳用规则 4、5，再用 L^1 范数界
`imp.fourier-transform-schwartz-to-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 → `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身

**(b) 乘以 $\xi^k$。** 对 $g\in\mathcal S$ 与 $k\ge0$ 归纳证明 $\xi^k\hat g(\xi)=(2\pi i)^{-k}\widehat{g^{(k)}}(\xi)$：$k=0$ 平凡；若对 $k$ 与一切 $g\in\mathcal S$ 成立，规则 4 对 $g^{(k)}\in\mathcal S$ 给出 $\widehat{g^{(k+1)}}=2\pi i\xi\widehat{g^{(k)}}=2\pi i\xi\,(2\pi i)^k\xi^k\hat g$（用归纳假设），即 $\xi^{k+1}\hat g=(2\pi i)^{-(k+1)}\widehat{g^{(k+1)}}$。

> 续见 proofs/imp.fourier-transform-schwartz-to-schwartz.4.md
