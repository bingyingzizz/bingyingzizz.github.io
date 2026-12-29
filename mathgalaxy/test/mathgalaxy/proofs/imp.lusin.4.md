# 截断到有界，用连续函数逼近的快速子列在小集合外一致收敛
`imp.lusin` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.measure-basic` 测度的基本性质 + `prop.markov-integral` Markov 不等式 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `prop.measurable-closure` 可测函数的封闭性 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `cor.lusin` Лузин 定理

**③ 一致收敛。** 在 $G_1^c$ 上，$k\ge1$ 时 $|f_M-g_k|<2^{-k}$，故 $g_k\rightrightarrows f_M$。对实部和虚部分别应用一致极限连续定理，所以 $f_M|_{G_1^c}$ 连续。

> 续见 proofs/imp.lusin.5.md
