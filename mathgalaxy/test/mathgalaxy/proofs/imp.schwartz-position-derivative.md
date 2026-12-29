# 对带权模平方求导并确定取等时的比例常数
`imp.schwartz-position-derivative` · 推出 · strong 边 · 根 `../`

`prop.schwartz-inner-product` Schwartz 空间的内积 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `lem.schwartz-integration-by-parts` Schwartz 函数在全实轴上的分部积分 + `thm.derivative-rules` 求导法则 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 → `prop.schwartz-position-derivative` Schwartz 函数的位置与导数范数估计

由 `prop.schwartz-closed-derivative-x` 和 `prop.schwartz-pointwise-algebra`，$u,v$ 和 $w=u\bar\psi$ 都属于 Schwartz 空间。对 $w$ 和常函数 $1$ 用 `lem.schwartz-integration-by-parts` 得 $\int w'=0$。由 `thm.derivative-rules`，
$$w'=|\psi|^2+(x-x_0)(\psi'\bar\psi+\psi\overline{\psi'})=|\psi|^2+2\operatorname{Re}(v\bar u),$$
因为 $-2\pi i\xi_0\psi\bar u$ 为纯虚数。按 

> 续见 proofs/imp.schwartz-position-derivative.2.md
