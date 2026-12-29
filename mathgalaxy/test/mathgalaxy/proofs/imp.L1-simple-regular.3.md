# 先逼近简单函数，再用紧集和开集控制误差
`imp.L1-simple-regular` · 推出 · strong 边 · 根 `../`

`thm.simple-approximation` 简单函数逼近 + `thm.mct` 单调收敛定理 + `prop.L1-vector-space` L¹ 是向量空间 + `prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `thm.completion` 测度完备化定理 + `def.compact` 紧 + `prop.integrability-criteria` 正负部与实虚部的可积性判据 + `prop.compact-basic-operations` 紧性的基本操作 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `thm.approximation-L1` L¹ 里的逼近

若 $K$ 非空，对任意非空集合 $A$ 记 $d(x,A)=\inf_{y\in A}|x-y|$。由欧氏距离的三角不等式，$d(x,A)\le |x-z|+d(z,A)$，交换 $x,z$ 得 $|d(x,A)-d(z,A)|\le|x-z|$，特别是到集合的距离函数连续。若 $U^c$ 非空，则因 $U$ 开、$K\subseteq U$，每个 $x\in K$ 有 $d(x,U^c)>0$。由 `prop.compact-basic-operations`，其在 $K$ 上的连续像是非空紧实子集；由 `cor.heine-borel`，这个像闭且有界，所以其下确界在像中，给

> 续见 proofs/imp.L1-simple-regular.4.md
