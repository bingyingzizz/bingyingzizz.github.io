# 快速衰减给出一致控制，平移各项后拼接积分
`imp.schwartz-periodization` · 推出 · strong 边 · 根 `../`

`prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.termwise-L1` L¹ 的逐项积分 + `prop.integration-substitution` 换元积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 → `prop.schwartz-periodization` Schwartz 函数的周期化与整数频率采样

固定整数 $m$。乘以 $e^{-2\pi imx}$ 后各项的模不变，各项绝对值的积分之和由上述可求和上界控制，故 `thm.termwise-L1` 允许逐项积分。以下有限区间上的两种积分由 `prop.riemann-implies-lebesgue` 一致，换元对实部、虚部分别用 `prop.integration-substitution`。左侧令 $y=x+n$，利用 `prop.circle-exponential-orthogonality` 给出的 $e^{2\pi imn}=1$ 得
$$\int_0^1 F(x)e^{-2\pi imx}dx=\sum_{n\in\mathbb Z}\int_n^{n+1} f(y)e^{-2\pi imy}dy=\hat f(m).$$
最后按 

> 续见 proofs/imp.schwartz-periodization.3.md
