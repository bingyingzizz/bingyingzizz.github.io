# 先逼近简单函数，再用紧集和开集控制误差
`imp.L1-simple-regular` · 推出 · strong 边 · 根 `../`

`prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `def.compact` 紧 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.approximation-L1` L¹ 里的逼近

定义 $h(x)=\max(0,1-d(x,K)/r)$，它连续，在 $K$ 上为一，在 $U$ 外为零。其支撑（非零集的闭包）包含于有界开集 $U$ 的闭包，故自身闭且有界，由 `cor.heine-borel` 紧。因此 $h$ 是紧支撑连续函数；它与示性函数的差也只在上述夹层内可能非零，且其模至多为一。若 $K$ 为空就取零函数。对有限个非零水平集分别作此逼近，若第一步误差小于 $\varepsilon/2$，再取 $\delta=\varepsilon/(2+2\sum_j |a_j|)$，则按系数加权的误差至多为 

> 续见 proofs/imp.L1-simple-regular.6.md
