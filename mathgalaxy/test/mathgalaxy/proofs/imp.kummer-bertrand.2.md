# Bertrand 判别法：Kummer 取 $c_n=n\log n$
`imp.kummer-bertrand` · 推出 · strong 边 · 根 `../`

`thm.kummer` Kummer 判别法 + `thm.integral-test` 积分判别法 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.log-properties` 实对数的乘积公式与导数 + `thm.mvt` Lagrange 中值定理 → `thm.bertrand-test` 贝特朗判别法（Bertrand）

$\sum1/(n\log n)$ 发散（`thm.integral-test`，$\int_2^{N}\frac{dx}{x\log x}=\log\log N-\log\log 2\to\infty$），由发散支得发散。
$\beta=1$：$K_n\to0$，两个例子 $\sum1/(n\log n)$ 与 $\sum1/(n\log n(\log\log n)^2)$ 均从 $n=3$ 起算。前者的相邻项比为 $(n+1)\log(n+1)/(n\log n)$，由上式知 $\beta=1$。后者的比值多出因子 $(\log\log(n+1)/\log\log n)^2=1+O(1/(n\log n\log\log n))$（由中值定理），不改变该系数。后者的被积函数为正且递减，原函数为 $-1/\log\log x$，所以后者由积分判别法收敛，前者发散，故无结论。$\blacksquare$
