# 正尾乘积的对数与平方项估计
`imp.series-square-and-product-equiconvergence` · 推出 · strong 边 · 根 `../`

`thm.series-term-zero` 级数收敛的必要条件 + `thm.product-log` 正项无穷乘积的对数判据 + `def.log-function` 对数函数与 e + `thm.derivative-rules` 求导法则 + `thm.taylor` Taylor 公式 + `thm.comparison-test` 比较判别法 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-arithmetic` 极限的四则运算与保序性 → `thm.series-square-and-product-equiconvergence` 平方项级数与无穷乘积同敛散

令 $h(x)=x-\log(1+x)$。有 $h(0)=h'(0)=0$，$h''(x)=1/(1+x)^2$。对 $0<|x|\le1/2$，Taylor 公式给出 $h(x)=x^2/(2(1+\xi)^2)$，其中 $\xi$ 在 $0$ 与 $x$ 之间。因此 $(2/9)x^2\le h(x)\le2x^2$，且 $x=0$ 时也成立。比较判别法给出 $\sum_{n\ge N}h(\alpha_n)$ 与 $\sum_{n\ge N}\alpha_n^2$ 同敛散。因 $\sum_{n\ge N}\alpha_n$ 已收敛，由级数线性性和 $\log(1+\alpha_n)=\alpha_n-h(\alpha_n)$，对数级数收敛当且仅当 $\sum_{n\ge N}h(\alpha_n)$ 收敛。有限首项不影响

> 续见 proofs/imp.series-square-and-product-equiconvergence.3.md
