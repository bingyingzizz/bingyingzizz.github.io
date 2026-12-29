# 归纳用规则 4、5，再用 L^1 范数界
`imp.fourier-transform-schwartz-to-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 → `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身

设 $f\in\mathcal S(\mathbb R)$。由 `prop.schwartz-closed-derivative-x` 归纳：$\mathcal S(\mathbb R)$ 对 $\frac d{dx}$ 与乘以 $x$ 封闭，由 `prop.schwartz-pointwise-algebra` 知它还对数乘封闭。因此对 $l\ge0$，$h_l(x)=(-2\pi i)^l\,x^lf(x)\in\mathcal S(\mathbb R)$，且它的每阶导数也属于 $\mathcal S(\mathbb R)$。

> 续见 proofs/imp.fourier-transform-schwartz-to-schwartz.2.md
