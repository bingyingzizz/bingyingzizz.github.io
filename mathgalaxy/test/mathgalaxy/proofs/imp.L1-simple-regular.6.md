# 先逼近简单函数，再用紧集和开集控制误差
`imp.L1-simple-regular` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `def.compact` 紧 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.approximation-L1` L¹ 里的逼近

$\delta=\varepsilon/(2+2\sum_j |a_j|)$，则按系数加权的误差至多为 $\delta\sum_j |a_j|<\varepsilon/2$，两步相加即得。
