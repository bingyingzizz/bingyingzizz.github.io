# 平方后作半轴伸缩，再交换积分次序
`imp.gaussian-integral` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分 + `prop.integration-substitution` 换元积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.gaussian-first-moment` 高斯函数的半轴一阶矩 + `prop.arctan-half-line-integral` 反正切型半轴积分 → `prop.gaussian-integral` Gauss 积分

记 $g(x)=e^{-\pi x^2}>0$（由 `prop.exp-properties`，实指数是非零实数的平方且连续），$J=\int_{(0,\infty)}g\in(0,\infty]$。由 `prop.nonnegative-improper-lebesgue`，以下各非负连续函数的半轴积分都可用有限区间的截断积分取极限。

**(a) Tonelli。** 由 `thm.tonelli`：$J^2=\int_0^\infty g(x)\Bigl(\int_0^\infty g(y)\,\mathrm{d}y\Bigr)\mathrm{d}x$。

> 续见 proofs/imp.gaussian-integral.2.md
