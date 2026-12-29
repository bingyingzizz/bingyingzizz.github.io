# 压缩映射原理 $\implies$ 逆映射定理（有限维）
`imp.inverse-function` · 推出 · strong 边 · 根 `../`

`thm.banach-fixed-point` 压缩映射原理 + `thm.mean-value-multi` 多元中值定理 + `thm.chain-rule-multi` 多元链式法则 + `cor.linear-full-rank` 秩与单满射判据 + `prop.adjugate-identity` 古典伴随矩阵恒等式 + `prop.complete-subspace` 度量子空间的完备性与闭性 + `thm.real-complete-metric` ℝ 是完备度量空间 → `thm.inverse-function` 逆映射定理

若 $\|y\|<r/2$，不动点满足 $\|x\|\le\|y\|+\|x\|/2<r/2+\|x\|/2$，故 $\|x\|<r$。于是记 $V := B(0, r) \cap f^{-1}(B(0, r/2))$、$W := B(0, r/2)$，则 $f|_V : V \to W$ 是双射。

（把 $V$ 取成开球与开原像之交，$V$、$W$ 都开。）

**第五步：逆映射连续。** 对 $y_1, y_2 \in W$，记 $x_i := g(y_i)$。由第三步的论证

> 续见 proofs/imp.inverse-function.7.md
