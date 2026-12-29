# 压缩映射原理 $\implies$ 逆映射定理（有限维）
`imp.inverse-function` · 推出 · strong 边 · 根 `../`

`thm.banach-fixed-point` 压缩映射原理 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `cor.linear-full-rank` 秩与单满射判据 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.real-complete-metric` ℝ 是完备度量空间 → `thm.inverse-function` 逆映射定理

$$k = f(x + h) - f(x) = Df(x)(h) + o(\|h\|)$$

由 $\|I-Df(x)\|\le1/2$，有 $\|Df(x)v\|\ge\|v\|/2$，故 $Df(x)$ 单射，同维有限维情形即为双射，且 $\|Df(x)^{-1}\|\le2$。作用 $Df(x)^{-1}$ 并用 $\|h\|\le2\|k\|$ 得 $h=Df(x)^{-1}k+o(\|k\|)$。这就证明了逆映射可微及其导数公式。

> 续见 proofs/imp.inverse-function.9.md
