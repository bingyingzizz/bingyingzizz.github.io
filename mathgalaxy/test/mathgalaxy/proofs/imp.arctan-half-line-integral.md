# 反正切型半轴积分
`imp.arctan-half-line-integral` · 推出 · strong 边 · 根 `../`

`prop.inverse-trig-derivatives` 反三角函数的导数与端点 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.trig-principal-intervals` 三角函数在主值区间上的双射 + `prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分 → `prop.arctan-half-line-integral` 反正切型半轴积分

由 `prop.inverse-trig-derivatives`，被积函数在实轴上以 $\arctan$ 为原函数。用 `thm.ftc-riemann-part2` 得
$$\int_0^R\frac{dt}{1+t^2}=\arctan R-\arctan 0=\arctan R.$$
由 `prop.trig-principal-intervals`，$\arctan R<\pi/2$，且对任意 $0<\varepsilon<\pi/2$，只要 $R>\tan(\pi/2-\varepsilon)$，就有 $\arctan R>\pi/2-\varepsilon$。故极限为 $\pi/2$，由 `prop.nonnegative-improper-lebesgue` 亦得 Lebesgue 积分值。
