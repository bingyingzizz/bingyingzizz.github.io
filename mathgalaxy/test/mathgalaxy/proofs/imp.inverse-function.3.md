# 压缩映射原理 $\implies$ 逆映射定理（有限维）
`imp.inverse-function` · 推出 · strong 边 · 根 `../`

`thm.banach-fixed-point` 压缩映射原理 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `cor.linear-full-rank` 秩与单满射判据 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.real-complete-metric` ℝ 是完备度量空间 → `thm.inverse-function` 逆映射定理

**第三步：对每个小 $y$，解 $f(x) = y$。** 设 $\|y\| \le r/2$。

定义 $\Psi_y(x) := y + \Phi(x)$。

若 $\|x\| \le r$ 则 $\|\Psi_y(x)\| \le \|y\| + \|\Phi(x) - \Phi(0)\| + \|\Phi(0)\| \le \frac{r}{2} + \frac{r}{2} = r$（注意 $\Phi(0) = 0$），故 $\Psi_y$ 把闭球 $\overline{B}(0, r)$ 映入自身；

> 续见 proofs/imp.inverse-function.4.md
