# Cauchy 乘积与原点处的差商
`imp.exp-series-properties` · 推出 · strong 边 · 根 `../`

`def.exp-function` 指数函数 + `prop.exp-convergence` 指数级数在全平面绝对收敛 + `thm.series-product` Cauchy 乘积 + `thm.binomial` 二项式定理 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `def.holomorphic` 全纯函数 + `def.binomial-coefficient` 二项式系数 + `def.factorial` 阶乘 + `prop.complex-field` 复数域与模的乘法性 → `prop.exp-properties` 指数函数的加法公式与复导数

由绝对收敛级数的 Cauchy 乘积定理和二项式定理，$\exp z\cdot\exp w$ 的第 $n$ 个卷积系数为

$$\sum_{k=0}^n\frac{z^k w^{n-k}}{k!(n-k)!}=\frac{(z+w)^n}{n!},$$

故乘积等于 $\exp(z+w)$。由级数 $\exp 0=1$，取 $w=-z$ 得 $\exp z\exp(-z)=1$，故无零点。当 $0<|h|\le1$ 时，

$$\left|\frac{\exp h-1}{h}-1\right|\le |h|\sum_{n=2}^\infty\frac1{n!}.$$

> 续见 proofs/imp.exp-series-properties.2.md
