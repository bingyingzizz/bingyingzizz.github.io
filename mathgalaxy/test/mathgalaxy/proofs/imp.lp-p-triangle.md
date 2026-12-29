# 由非负数幂次的次可加性积分
`imp.lp-p-triangle` · 推出 · strong 边 · 根 `../`

`def.lp-norm` L^p 空间与（拟）范数 + `def.quasi-norm` 拟范数与 p-Banach 空间 + `prop.real-power-laws` 实指数幂的良定义性与加法律 + `prop.measurable-closure` 可测函数的封闭性 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `prop.integral-zero-iff` 积分为零 ⟺ 几乎处处为零 + `def.integral-simple` 简单函数的积分 + `thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 → `prop.lp-p-triangle` 小指数 Lᵖ 的 p 次三角不等式

函数加法与数乘保持可测性。对非负数 $a,b$，若 $a=0$ 或 $b=0$（包括二者皆零），则 $(a+b)^p=a^p+b^p$。以下设 $a,b>0$，令 $t=a/(a+b)\in(0,1)$，由 `prop.real-power-laws` 对正底数的指数单调性，$t^p\ge t$ 且 $(1-t)^p\ge 1-t$，相加并乘以 $(a+b)^p$ 即得 $(a+b)^p\le a^p+b^p$。对复数模的三角不等式应用这个估计并积分。这里非负 Lebesgue 积分的加法与非负常数齐次性可由下

> 续见 proofs/imp.lp-p-triangle.2.md
