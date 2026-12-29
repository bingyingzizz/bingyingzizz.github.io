# 截断到有界，用连续函数逼近的快速子列在小集合外一致收敛
`imp.lusin` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.measure-basic` 测度的基本性质 + `prop.markov-integral` Markov 不等式 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `prop.measurable-closure` 可测函数的封闭性 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 → `cor.lusin` Лузин 定理

**② 连续逼近。** 将截断函数在区间外补零，所得函数在实线上可积。由 `thm.approximation-L1`，对每个 $k$ 有连续函数 $g_k$（限制到 $[a,b]$）使 $\int|f_M-g_k|<4^{-k}\varepsilon/8$。令 $A_k=\{|f_M-g_k|\ge2^{-k}\}$，由 $2^{-k}\chi_{A_k}\le |f_M-g_k|$ 积分得 $m(A_k)\le2^{k}\int|f_M-g_k|\le2^{-k}\varepsilon/8$。令 $G_j=\bigcup_{k\ge j}A_k$，

> 续见 proofs/imp.lusin.3.md
