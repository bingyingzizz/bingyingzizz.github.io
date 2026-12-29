# Gauss 判别法：由 Raabe 处理 $\mu\ne1$，$\mu=1$ 单独比较
`imp.kummer-gauss` · 推出 · strong 边 · 根 `../`

`thm.raabe-test` 拉阿伯判别法（Raabe） + `thm.p-series` p-级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `def.log-function` 对数函数与 e → `thm.gauss-test` Gauss 判别法

由 $\log(1+t)/t\to1$，对数 $\log(b_n/b_{n+1})$ 也为 $O(n^{-1-\delta})$，故与收敛的 $p$ 级数比较可知对数级数绝对收敛。其部分和为 $\log b_1-\log b_{n+1}$，故 $\log b_{n+1}$ 趋于某个实数 $c$。由 `def.log-function` 的反函数关系和 `prop.exp-real-range` 的连续性与正值性，$b_n\to b=\exp(c)>0$。于是 $a_n\sim b/n$，与调和级数比较即知发散。
