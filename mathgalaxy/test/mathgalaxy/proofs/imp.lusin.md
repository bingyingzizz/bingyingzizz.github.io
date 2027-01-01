# 截断到有界，用连续函数逼近的快速子列在小集合外一致收敛
`imp.lusin` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.measure-basic` 测度的基本性质 + `prop.markov-integral` Markov 不等式 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `prop.measurable-closure` 可测函数的封闭性 + `prop.integrable-domination` 可积控制判据 → `cor.lusin` Лузин 定理

设 $f:[a,b]\to\mathbb{C}$ Lebesgue 可测（有限值），$\varepsilon>0$，$m$ 为 Lebesgue 测度。

**① 截断。** $\{|f|>M\}$ 随 $M$ 递减到空集，$m([a,b])<\infty$，故取 $M$ 使 $m(B)<\varepsilon/4$，$B=\{|f|>M\}$。令 $f_M=f\chi_{B^c}$。它可测，且模不超过区间上的可积常函数 $M$，由 `prop.integrable-domination`，$f_M\in L^1([a,b])$。

> 续见 proofs/imp.lusin.2.md
