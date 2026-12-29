# 先取可测零集包络，再用完备性吸收零集的子集
`imp.complete-measurable` · 推出 · strong 边 · 根 `../`

`def.complete-measure` 完备测度 + `def.ae` 几乎处处 + `prop.measurable-closure` 可测函数的封闭性 → `prop.complete-measurable` 完备性 ⟺ 不破坏可测性

**$(\implies)$** 设 $\mu$ 完备。

(a) 设 $f$ 可测，$f = g$ a.e.，取 $N \in \mathcal{M}$、$\mu(N) = 0$、$\{f \ne g\} \subseteq N$（`def.ae`）。对 Borel（或开）集 $B$，
$$g^{-1}(B) = \bigl(f^{-1}(B) \setminus N\bigr) \cup \bigl(g^{-1}(B) \cap N\bigr).$$
第一块属于 $\mathcal{M}$；第二块是零集 $N$ 的子集，由完备性属于 $\mathcal{M}$。故 $g$ 可测。

> 续见 proofs/imp.complete-measurable.2.md
