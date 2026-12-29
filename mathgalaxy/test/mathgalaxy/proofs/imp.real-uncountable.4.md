# 完备性（确界原理）$\implies \mathbb{R}$ 不可数（闭区间套 + 对角线）
`imp.real-uncountable` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `thm.schroder-bernstein` Schröder–Bernstein 定理 + `thm.cantor` Cantor 定理 + `lem.archimedean` Archimedes 性质 + `thm.monotone-convergence` 单调有界定理 → `thm.real-uncountable` ℝ 不可数

**④ 基数版本。** 先用严格递增函数 $x\mapsto(1+x/(1+|x|))/2$ 将实数单射到开单位区间。逐次二等分所在的左闭右开区间，记录选取右半的步骤编号。编号集相同的两点每一步都在同一段内，距离至多 $2^{-n}$ 对一切正整数 $n$ 成立，由 `lem.archimedean` 和 $2^n\ge n+1$，故两点相同。于是得到 $\mathbb{R} \hookrightarrow \mathcal{P}(\mathbb{N})$；

> 续见 proofs/imp.real-uncountable.5.md
