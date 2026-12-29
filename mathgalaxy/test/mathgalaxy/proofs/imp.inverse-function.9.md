# 压缩映射原理 $\implies$ 逆映射定理（有限维）
`imp.inverse-function` · 推出 · strong 边 · 根 `../`

`thm.banach-fixed-point` 压缩映射原理 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `cor.linear-full-rank` 秩与单满射判据 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.real-complete-metric` ℝ 是完备度量空间 → `thm.inverse-function` 逆映射定理

**第七步：连续性。** 求逆在可逆矩阵上连续，由 `prop.adjugate-identity` 把逆写成伴随矩阵除以非零行列式即可看出。因此 $Dg=(Df\circ g)^{-1}$ 连续。若 $f$ 为 $C^k$，上述求逆公式在可逆矩阵上光滑。已知 $g$ 为 $C^j$ 且 $j<k$ 时，导数公式右端为 $C^j$，故 $g$ 为 $C^{j+1}$。归纳即得相同阶的

> 续见 proofs/imp.inverse-function.10.md
