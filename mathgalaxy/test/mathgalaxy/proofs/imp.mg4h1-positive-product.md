# 非负增量无穷乘积判据
`imp.mg4h1-positive-product` · 推出 · strong 边 · 根 `../`

`thm.product-log` 正项无穷乘积的对数判据 + `thm.product-necessary` 无穷乘积收敛的必要条件 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.comparison-test` 比较判别法 + `prop.log-properties` 实对数的乘积公式与导数 → `thm.positive-product` 非负增量无穷乘积判据

若 $\sum\alpha_n$ 收敛，由通项必要条件得 $\alpha_n\to0$。若 $\prod_{n\ge1}(1+\alpha_n)$ 收敛，由乘积收敛的必要条件也得 $\alpha_n\to0$，且正项乘积的对数判据给出 $\sum\log(1+\alpha_n)$ 收敛。因为 $\log 1=0$ 且 $\log$ 在 $1$ 的导数为 $1$，有 $\lim_{t\to0}\log(1+t)/t=1$。因而对充分大的 $n$，$\alpha_n/2\le\log(1+\alpha_n)\le2\alpha_n$，零项也满足。两个方向均可用比较判别法，再由正项乘积的对数判据换回乘积。
