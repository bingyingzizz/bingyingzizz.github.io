# 用可积性与有界性控制乘积，再换元证明交换律
`imp.convolution-well-defined` · 推出 · strong 边 · 根 `../`

`lem.schwartz-integrable-bounded` Schwartz 函数有界且可积 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 + `prop.integration-substitution` 换元积分 + `prop.integrable-examples` 哪些函数可积 + `prop.riemann-implies-lebesgue` Riemann 可积蕴含 Lebesgue 可积 + `thm.dct` 控制收敛定理 + `def.integral-complex` 复函数的积分 + `prop.integral-abs-ineq` 积分绝对值不等式 → `prop.convolution-well-defined` 卷积良定

**(2)** 对实部、虚部分别处理（`def.integral-complex`）。固定 $x,N$，令 $F(t)=f(t)g(x-t)$（连续，故在有限闭区间上 Riemann 可积；有限区间上的 Riemann 积分等于 Lebesgue 积分，`prop.riemann-implies-lebesgue`）。取 $\varphi(s)=x-s$ 于 $[x-N,x+N]$，$\varphi(x-N)=N$，$\varphi(x+N)=-N$，$\varphi'=-1$，$F(\varphi(s))=f(x-s)g(s)$。`prop.integration-substitution` 给 

> 续见 proofs/imp.convolution-well-defined.3.md
