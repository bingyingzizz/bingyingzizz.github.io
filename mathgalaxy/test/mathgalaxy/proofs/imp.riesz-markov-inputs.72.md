# 用紧支截断函数构造外测度，再由分层估计恢复泛函
`imp.riesz-markov-inputs` · 推出 · strong 边 · 根 `../`

`def.radon-measure` Radon 测度 + `prop.borel-local-finite` 局部有限与紧集上有限 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `def.integral-simple` 简单函数的积分 + `def.integral-nonneg` 非负函数的积分 + `prop.one-point-hausdorff` 一点紧化的分离性 + `prop.simple-integral-props` 简单函数积分的性质 + `prop.L1-vector-space` L¹ 是向量空间 + `def.borel` Borel σ-代数 + `thm.caratheodory` Carathéodory 定理 + `lem.urysohn` Урысон 引理 + `def.one-point-compactification` 一点紧化 + `prop.compact-basic-operations` 紧性的基本操作 + `prop.compact-hausdorff-normal` 紧 Hausdorff 空间正规 + `def.outer-measure` 外测度 → `thm.riesz-markov` Riesz–Markov 表示

$$\mu^{*}(A \cap U) + \mu^{*}(A \setminus U) \le \mu(V \cap U) + \mu(V \setminus K) \le (\nu(K) + \varepsilon) + \mu(V \setminus K) \le \mu(V) + \varepsilon < \mu^{*}(A) + 2\varepsilon.$$

> 续见 proofs/imp.riesz-markov-inputs.73.md
