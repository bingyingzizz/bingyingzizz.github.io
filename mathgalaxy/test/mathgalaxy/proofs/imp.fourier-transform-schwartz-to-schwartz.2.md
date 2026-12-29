# 归纳用规则 4、5，再用 L^1 范数界
`imp.fourier-transform-schwartz-to-schwartz` · 推出 · strong 边 · 根 `../`

`prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `prop.fourier-transform-rules` Fourier 变换的运算规则 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `prop.fourier-transform-well-defined` Schwartz 函数的 Fourier 积分良定 + `lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 → `thm.fourier-transform-schwartz-to-schwartz` Fourier 变换把 Schwartz 空间映到自身

**(a) $\hat f$ 光滑。** 对 $l$ 归纳证明：$\hat f$ 是 $l$ 次可微的，且 $\bigl(\frac d{d\xi}\bigr)^l\hat f=\widehat{h_l}$。当 $l=0$ 时 $h_0=f$，等式两边相同。若对 $l$ 成立，对 $h_l\in\mathcal S$ 用 `prop.fourier-transform-rules` 的规则 5：$\widehat{h_l}$ 可微，其导数是 $\widehat{-2\pi ix\,h_l}=\widehat{h_{l+1}}$。所以 $\hat f\in C^\infty(\mathbb R;\mathbb C)$。

> 续见 proofs/imp.fourier-transform-schwartz-to-schwartz.3.md
