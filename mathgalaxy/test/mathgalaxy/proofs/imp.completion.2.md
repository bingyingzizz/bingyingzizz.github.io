# 补入可测零集的子集，逐项验证测度公理
`imp.completion` · 推出 · strong 边 · 根 `../`

`def.null-set` 零集 + `prop.measure-basic` 测度的基本性质 → `thm.completion` 测度完备化定理

**② $\bar{\mu}$ 良定义。** 设 $E_{1} \cup F_{1} = E_{2} \cup F_{2}$ 且 $F_{i} \subseteq N_{i}$（零集）。

由 $E_{1} \subseteq E_{2} \cup N_{2}$ 得 $\mu (E_{1}) \le \mu (E_{2}) + 0$，反向同理，故 $\mu (E_{1}) = \mu (E_{2})$。

**③ $\bar{\mu}$ 是测度。** 它非负，空集的测度为零。若 $A_j=E_j\cup F_j$ 两两不交，则 $E_j$ 也两两不交。由第一步的并集表示及第二步，$\bar\mu(\bigcup_j A_j)=\mu(\bigcup_j E_j)=\sum_j\mu(E_j)=\sum_j\bar\mu(A_j)$。

**④ 完备。** 若 $\bar{\mu}(E \cup F) = 0$，则 $\mu (E) = 0$，于是 $E \cup F \subseteq E \cup N$ 是原测度空间中某个零集的子集。按 $\bar{\mathcal{M}}$ 的定义，取可测部分为空集，其任意子集也属于 $\bar{\mathcal{M}}$。

> 续见 proofs/imp.completion.3.md
