# 简单函数运算律经单调收敛传至非负积分
`imp.nonnegative-integral-linearity` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `prop.simple-integral-props` 简单函数积分的性质 + `thm.mct` 单调收敛定理 + `prop.measurable-closure` 可测函数的封闭性 → `prop.nonnegative-integral-linearity` 非负积分的可加性与齐次性

取非负简单函数列 $\varphi_n\uparrow f$、$\psi_n\uparrow g$。则 $\varphi_n+\psi_n$ 也是非负简单函数，逐点递增至 $f+g$。由简单函数积分的加法性与单调收敛定理，

$$\int(f+g)=\lim_n\int(\varphi_n+\psi_n)=\lim_n\left(\int\varphi_n+\int\psi_n\right)=\int f+\int g.$$

右边无相减，故即使有一项或两项趋于正无穷也成立。若 $c>0$，则 $c\varphi_n\uparrow cf$，由简单函数积分齐次性和单调收敛，$\int cf=\lim_n c\int\varphi_n=c\int f$。若 $c=0$，按约定 $cf$ 是零函数，等式两边均为零。
