# 正项无穷乘积的对数判据
`imp.mg4h1-product-log` · 推出 · strong 边 · 根 `../`

`def.log-function` 对数函数与 e + `def.exp-function` 指数函数 + `prop.differentiable-implies-continuous` 可导 ⟹ 连续 + `prop.limit-arithmetic` 极限的四则运算与保序性 → `thm.product-log` 正项无穷乘积的对数判据

因 $u_n>0$，部分积 $P_n>0$，且 $\log P_n=\sum_{j=1}^n\log u_j$。实对数与实指数可导，故连续。若 $P_n\to L\ne0$，由极限保序知 $L>0$，从而 $\log P_n\to\log L$。反之若对数部分和趋于 $s\in\mathbb R$，则 $P_n=\exp(\log P_n)\to\exp s>0$。
