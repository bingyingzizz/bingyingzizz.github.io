# 截断到有界，用连续函数逼近的快速子列在小集合外一致收敛
`imp.lusin` · 推出 · strong 边 · 根 `../`

`thm.approximation-L1` L¹ 里的逼近 + `prop.measure-basic` 测度的基本性质 + `prop.markov-integral` Markov 不等式 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `thm.uniform-limit-continuous` 一致收敛保连续 + `prop.measurable-closure` 可测函数的封闭性 + `prop.integrable-domination` 可积控制判据 → `cor.lusin` Лузин 定理

**④ 回到 $f$ 并取紧集。** 在 $C=G_1^c\cap B^c$ 上 $f=f_M$，故 $f|_C$ 连续，且 $m(C^c)<\varepsilon/2$。$C$ 可测，由完备化的定义可取 Borel 集 $D\subseteq C$，使 $m(C\setminus D)=0$。由 `prop.regular-borel-euclidean`，存在紧集 $E\subseteq D$ 使 $m(D\setminus E)<\varepsilon/2$，故 $m(C\setminus E)<\varepsilon/2$。则 $m([a,b]\setminus E)<\varepsilon$，$f|_E$ 连续。

> 续见 proofs/imp.lusin.6.md
