# 对带权模平方求导并确定取等时的比例常数
`imp.schwartz-position-derivative` · 推出 · strong 边 · 根 `../`

`prop.schwartz-inner-product` Schwartz 空间的内积 + `prop.schwartz-closed-derivative-x` Schwartz 空间对求导与乘 x 封闭 + `prop.schwartz-pointwise-algebra` Schwartz 空间对线性组合、逐点乘积与共轭封闭 + `lem.schwartz-integration-by-parts` Schwartz 函数在全实轴上的分部积分 + `thm.derivative-rules` 求导法则 + `thm.cauchy-schwarz` Cauchy–Schwarz 不等式 → `prop.schwartz-position-derivative` Schwartz 函数的位置与导数范数估计

`prop.schwartz-inner-product` 的内积约定积分，得 $0=1+2\operatorname{Re}\langle v,u\rangle$。因此两向量均非零，由 `thm.cauchy-schwarz`，
$$\tfrac12=-\operatorname{Re}\langle v,u\rangle\le|\langle v,u\rangle|\le\|v\|_2\|u\|_2.$$
第一处取等要求内积为负实数，第二处取等要求 $v=\lambda u$。由 $\langle v,u\rangle=\lambda\|u\|_2^2$，两者同时成立当且仅当 $\lambda=-2B$ 且 $B>0$。
