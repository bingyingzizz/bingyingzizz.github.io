# 补入可测零集的子集，逐项验证测度公理
`imp.completion` · 推出 · strong 边 · 根 `../`

`def.null-set` 零集 + `prop.measure-basic` 测度的基本性质 → `thm.completion` 测度完备化定理

设 $(X, \mathcal{M}, \mu )$ 是测度空间，$\bar{\mathcal{M}} = \{ E \cup F : E \in \mathcal{M}, F \subseteq N,\ N\in\mathcal N\}$，其中 $\mathcal N$ 为原测度空间的可测零集族。

**① $\bar{\mathcal{M}}$ 是 $\sigma$ 代数。** 取 $F=N=\emptyset$ 可知它包含 $\mathcal M$，故含 $X$。

对可数并有 $\bigcup (E_{j} \cup F_{j}) = (\bigcup E_{j}) \cup (\bigcup F_{j})$，而 $\bigcup F_{j} \subseteq \bigcup N_{j}$。由测度的次可加性，即使这些零集有交叠，仍有 $\mu(\bigcup N_j)\le\sum_j\mu(N_j)=0$，故 $\bigcup N_j$ 是可测零集。

集合 $E \cup F$ 的补是

$$(E \cup F)^c = (E^c \cap N^c) \cup ((E^c \cap N) \setminus F).$$

第一块属于 $\mathcal{M}$，第二块含在零集 $N$ 里，故属于 $\bar{\mathcal{M}}$ 的形状。

> 续见 proofs/imp.completion.2.md
