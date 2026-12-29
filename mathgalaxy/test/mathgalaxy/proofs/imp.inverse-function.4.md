# 压缩映射原理 $\implies$ 逆映射定理（有限维）
`imp.inverse-function` · 推出 · strong 边 · 根 `../`

`thm.banach-fixed-point` 压缩映射原理 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `cor.linear-full-rank` 秩与单满射判据 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.real-complete-metric` ℝ 是完备度量空间 → `thm.inverse-function` 逆映射定理

它又是系数 $\frac{1}{2}$ 的压缩映射。

欧氏空间的 Cauchy 列逐坐标为实 Cauchy 列，由 `thm.real-complete-metric` 各坐标收敛。只有有限个坐标，故欧氏距离也趋于零。再由 `prop.complete-subspace`，闭球完备。由压缩映射原理 $\Psi_y$ 有唯一不动点 $x \in \overline{B}(0,r)$，即 $f(x) = y$。

> 续见 proofs/imp.inverse-function.5.md
