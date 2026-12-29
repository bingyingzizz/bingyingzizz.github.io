# 平方后作半轴伸缩，再交换积分次序
`imp.gaussian-integral` · 推出 · strong 边 · 根 `../`

`thm.tonelli` Tonelli 定理 + `prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分 + `prop.integration-substitution` 换元积分 + `prop.exp-properties` 指数函数的加法公式与复导数 + `prop.gaussian-first-moment` 高斯函数的半轴一阶矩 + `prop.arctan-half-line-integral` 反正切型半轴积分 → `prop.gaussian-integral` Gauss 积分

**(c)** 由 `prop.exp-properties`， $J^2=\int_0^\infty\int_0^\infty x\,e^{-\pi(1+t^2)x^2}\,\mathrm{d}t\,\mathrm{d}x$，被积函数非负，再用 `thm.tonelli` 交换顺序：$J^2=\int_0^\infty\Bigl(\int_0^\infty x\,e^{-\pi(1+t^2)x^2}dx\Bigr)dt$。

**(d) 代入两条半轴积分公式。** 在 `prop.gaussian-first-moment` 中取 $a=\pi(1+t^2)$，再用 `prop.arctan-half-line-integral` 得
$$J^2=\int_0^\infty\frac{dt}{2\pi(1+t^2)}=\frac{1}{2\pi}\cdot\frac{\pi}{2}=\frac14.$$
故 $J$ 有限且等于 $1/2$。

> 续见 proofs/imp.gaussian-integral.4.md
