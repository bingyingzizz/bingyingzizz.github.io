# 先逼近简单函数，再用紧集和开集控制误差
`imp.L1-simple-regular` · 推出 · strong 边 · 根 `../`

`prop.dense-simple-compact-support` 有限测度支撑的简单函数稠密 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `def.compact` 紧 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.approximation-L1` L¹ 里的逼近

由 `prop.dense-simple-compact-support` 取 $p=1$。存在非零集为有限测度集的简单函数 $\varphi=\sum_j a_j\chi_{E_j}$，使 $\int|f-\varphi|\,d\mu<\varepsilon/2$。可取各非零水平集为相互不交的 $E_j$，每个非零水平集均有有限测度。这就证明一般测度空间的第一项。

现在设测度满足欧氏空间中的附加条件。由 `thm.completion`，完备化中的每个可测集与某个 Borel 集只差一个零集，故只需逼近有限测度 Borel 集 $E$ 的示性函数。

> 续见 proofs/imp.L1-simple-regular.2.md
