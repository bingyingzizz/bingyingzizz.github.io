# Gauss 判别法：由 Raabe 处理 $\mu\ne1$，$\mu=1$ 单独比较
`imp.kummer-gauss` · 推出 · strong 边 · 根 `../`

`thm.raabe-test` 拉阿伯判别法（Raabe） + `thm.p-series` p-级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.log-properties` 实对数的乘积公式与导数 + `prop.exp-real-range` 实指数函数的单调性与值域 + `def.log-function` 对数函数与 e → `thm.gauss-test` Gauss 判别法

当 $\mu\ne1$ 时，Raabe 量 $n(a_n/a_{n+1}-1)=\mu+O(n^{-\delta})$ 趋于 $\mu$，故 $\mu>1$ 时收敛，$\mu<1$ 时发散。

若 $\mu=1$，令 $b_n=na_n$，则

$$\frac{b_n}{b_{n+1}}=\frac{n}{n+1}\left(1+\frac1n+O(n^{-1-\delta})\right)=1+O(n^{-1-\delta}).$$

> 续见 proofs/imp.kummer-gauss.2.md
