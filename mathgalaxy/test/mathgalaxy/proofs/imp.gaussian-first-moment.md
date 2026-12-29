# 高斯函数的半轴一阶矩
`imp.gaussian-first-moment` · 推出 · strong 边 · 根 `../`

`prop.nonnegative-improper-lebesgue` 非负连续函数的半轴积分 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `thm.derivative-rules` 求导法则 + `prop.exp-properties` 指数函数的加法公式与复导数 + `def.exp-function` 指数函数 → `prop.gaussian-first-moment` 高斯函数的半轴一阶矩

由 `prop.exp-properties` 及链式法则，$-e^{-a x^2}/(2a)$ 的导数是 $x e^{-a x^2}$。用 `thm.ftc-riemann-part2` 得
$$\int_0^R x e^{-a x^2}\,dx=\frac{1-e^{-aR^2}}{2a}.$$
对 $s\ge0$，指数级数给出 $e^s\ge1+s$，加法公式给出 $0<e^{-s}=1/e^s\le1/(1+s)$。取 $s=aR^2$，右边趋于零。再由 `prop.nonnegative-improper-lebesgue` 得结论。
