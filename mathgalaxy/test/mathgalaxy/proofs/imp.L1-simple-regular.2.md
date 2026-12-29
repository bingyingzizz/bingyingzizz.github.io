# 先逼近简单函数，再用紧集和开集控制误差
`imp.L1-simple-regular` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `def.compact` 紧 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.approximation-L1` L¹ 里的逼近

由 `prop.regular-borel-euclidean`，给定 $\delta>0$，可取紧集 $K\subseteq E$ 和开集 $V\supseteq E$ 使 $\mu(V\setminus K)<\delta$。取含 $K$ 的有界开球 $B$，令 $U=V\cap B$。每个 $K$ 中的点都在一个包含于 $U$ 的有界开方盒（有界开区间的笛卡尔积）内；由紧性取有限子覆盖，其并的示性函数与 $\chi_E$ 仅可能在 $V\setminus K$ 中不同。

> 续见 proofs/imp.L1-simple-regular.3.md
