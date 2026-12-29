# 用 Zorn 引理取极大标准正交集，再考察正交补
`imp.fa-orthbasis` · 推出 · strong 边 · 根 `../`

`thm.projection-subspace` 闭子空间的正交投影 + `lem.zorn` Zorn 引理 + `def.orthonormal-family` 标准正交族 + `def.orthonormal-set` 完备标准正交族 → `thm.orthonormal-basis-exists` 正交基存在

设 $\mathcal S$ 是 $H$ 中所有标准正交集组成的族，按包含关系排序。空集属于 $\mathcal S$。

若 $\mathcal{T}\subseteq\mathcal S$ 是链，令 $A := \bigcup_{B \in \mathcal{T}} B$：$A$ 中的每个向量都属于某个标准正交集，故范数为一；任取不同的 $x,y\in A$，由全序性，它们同属链中某个集合，故互相正交。

所以 $A \in \mathcal{S}$ 且是上界。
Zorn 给极大元 $M$。

若 $\overline{\operatorname{span} M} \ne H$，由正交分解取 $0 \ne z \perp \overline{\operatorname{span} M}$，则 $M \cup \{z/\|z\|\}$ 仍标准正交且严格更大，矛盾。

∎

> 零空间的极大标准正交集为空集，其线性张成就是零空间。
