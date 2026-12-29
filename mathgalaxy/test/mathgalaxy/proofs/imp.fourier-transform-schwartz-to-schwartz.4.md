# 归纳用规则 4、5，再用 L^1 范数界
`imp.fourier-transform-schwartz-to-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 → `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身

**(c) 加权导数。** 取 $g=h_l$：$\xi^k\bigl(\frac d{d\xi}\bigr)^l\hat f=\xi^k\widehat{h_l}=(2\pi i)^{-k}\widehat{h_l^{(k)}}$，这就是所述恒等式。$h_l^{(k)}\in\mathcal S\subseteq L^1$（`lem.schwartz-integrable-bounded`），由 `prop.fourier-transform-well-defined` 的范数界 $|\hat u|\le\|u\|_1$：


> 续见 proofs/imp.fourier-transform-schwartz-to-schwartz.5.md
