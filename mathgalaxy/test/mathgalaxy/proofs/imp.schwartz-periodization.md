# 快速衰减给出一致控制，平移各项后拼接积分
`imp.schwartz-periodization` · 推出 · strong 边 · 根 `../`

`prop.weierstrass-m-test` Weierstrass 判别法 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.termwise-L1` L¹ 的逐项积分 + `prop.integration-substitution` 换元积分 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `prop.circle-exponential-orthogonality` 圆周指数函数的标准正交性 → `prop.schwartz-periodization` Schwartz 函数的周期化与整数频率采样

取 $C=\sup_y(1+y^2)|f(y)|<\infty$。若 $|x|\le R$ 且 $|n|>\max(1,2R)$，则 $|x+n|\ge |n|/2$，所以
$$|f(x+n)|\le4C/n^2\le4C\left(\frac1{|n|-1}-\frac1{|n|}\right).$$
由 `prop.weierstrass-m-test` 和 `thm.uniform-limit-continuous`，级数在 $[-R,R]$ 上绝对一致收敛且和连续。$R$ 任意，故 $F$ 在实轴上连续。由绝对收敛可移标得 $F(x+1)=F(x)$。

> 续见 proofs/imp.schwartz-periodization.2.md
