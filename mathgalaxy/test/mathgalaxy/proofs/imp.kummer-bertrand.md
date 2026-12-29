# Bertrand 判别法：Kummer 取 $c_n=n\log n$
`imp.kummer-bertrand` · 推出 · strong 边 · 根 `../`

`thm.kummer` Kummer 判别法 + `thm.integral-test` 积分判别法 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.log-properties` 实对数的乘积公式与导数 + `thm.mvt` Lagrange 中值定理 → `thm.bertrand-test` 贝特朗判别法（Bertrand）

设 $\frac{a_n}{a_{n+1}}=1+\frac1n+\frac{\beta}{n\log n}+o\bigl(\frac1{n\log n}\bigr)$，取 $c_n=n\log n$（$n\ge2$）。则
$$K_n=n\log n\cdot\frac{a_n}{a_{n+1}}-(n+1)\log(n+1).$$
由中值定理，$\log(1+1/n)=1/(n+\theta_n)$，其中 $0<\theta_n<1$，故 $\log(1+1/n)=1/n+O(1/n^2)$。展开得 $(n+1)\log(n+1)=n\log n+\log n+1+O(1/n)$，而 $n\log n\cdot\frac{a_n}{a_{n+1}}=n\log n+\log n+\beta+o(1)$。后式减前式，得 $K_n=\beta-1+o(1)$。
$\beta>1$：$\liminf K_n>0$，由 Kummer 收敛支得收敛（收敛支不需要 $\sum1/c_n$ 的条件）。
$\beta<1$：最终 $K_n\le0$；又 

> 续见 proofs/imp.kummer-bertrand.2.md
