# 正项无穷乘积的对数判据
`imp.mg4h1-product-log` · 推出 · strong 边 · 根 `../`

`prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `def.log-function` 对数函数与 e + `prop.limit-order-preservation` 极限的保序性 → `thm.product-log` 正项无穷乘积的对数判据

因 $u_n>0$，部分积 $P_n>0$，且 $\log P_n=\sum_{j=1}^n\log u_j$。由 `prop.log-properties` 与 `prop.exp-real-range`，实对数与实指数均连续，且实指数恒正。若 $P_n\to L\ne0$，由 `prop.limit-order-preservation`知 $L>0$，从而 $\log P_n\to\log L$。反之若对数部分和趋于 $s\in\mathbb R$，由 `def.log-function` 的反函数关系得 $P_n=\exp(\log P_n)\to\exp s>0$。
