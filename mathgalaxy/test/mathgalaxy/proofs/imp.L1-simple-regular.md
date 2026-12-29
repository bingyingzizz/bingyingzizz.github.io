# 先逼近简单函数，再用紧集和开集控制误差
`imp.L1-simple-regular` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `def.compact` 紧 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.approximation-L1` L¹ 里的逼近

对非负可积 $h$ 取非负简单函数 $s_n\uparrow h$，由单调收敛及线性得 $\int|h-s_n|=\int h-\int s_n\to0$。分别用于实部、虚部各自的正负部，再用三角不等式相加。所得可积简单函数的非零水平集均有有限测度。

现在设测度满足欧氏空间中的附加条件。由 `thm.completion`，完备化中的每个可测集与某个 Borel 集只差一个零集，故只需逼近有限测度 Borel 集 $E$ 的示性函数。

> 续见 proofs/imp.L1-simple-regular.2.md
