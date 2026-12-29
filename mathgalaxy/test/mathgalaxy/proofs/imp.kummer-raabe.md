# Raabe 判别法：Kummer 取 $c_n=n$
`imp.kummer-raabe` · 推出 · strong 边 · 根 `../`

`thm.kummer` Kummer 判别法 + `thm.p-series` p-级数 + `thm.integral-test` 积分判别法 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.log-properties` 实对数的乘积公式与导数 + `thm.mvt` Lagrange 中值定理 → `thm.raabe-test` 拉阿伯判别法（Raabe）

在 Kummer 判别法中取 $c_n=n$。则
$$K_n=n\frac{a_n}{a_{n+1}}-(n+1)=n\Bigl(\frac{a_n}{a_{n+1}}-1\Bigr)-1\to R-1 .$$
$R>1$：$\liminf K_n=R-1>0$，由收敛支得收敛；且 $\sum1/c_n=\sum1/n$ 发散，符合 Kummer 的假设（收敛支只需要 $c_n>0$，此处仍可用）。
$R<1$：$K_n\to R-1<0$，最终 $K_n\le0$；$\sum1/n$ 发散，由发散支得发散。
$R=1$：调和级数发散；$\sum_{n\ge2}1/(n(\log n)^2)$ 的通项对应正递减函数，因 $\int_2^b\frac{dx}{x(\log x)^2}=1/\log 2-1/\log b$ 有有限极限，由积分判别收敛。两者均有 $R=1$。后一例中，对自然对数用中值定理得 $0<\log(1+1/n)\le1/n$，从而 $\log(n+1)/\log n=1+O(1/(n\log n))$。平方后乘

> 续见 proofs/imp.kummer-raabe.2.md
