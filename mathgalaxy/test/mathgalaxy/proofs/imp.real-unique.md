# $\mathbb{Q}$ 稠密 $\implies$ 完备有序域与 $\mathbb{R}$ 同构
`imp.real-unique` · 推出 · strong 边 · 根 `../`

`lem.archimedean` Archimedes 性质 + `prop.rational-embedding` 有理数域到有序域的唯一嵌入 + `def.real` 实数系 ℝ + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.archimedean-ordered-field-rational-density` 阿基米德有序域中有理数稠密 → `thm.real-unique` 完备有序域的唯一性

设 $K$ 是完备有序域，$K'=\mathbb{R}$（`thm.real-ordered-field` 给出它完备）。先构造 $K\to K'$ 的同构，最后取逆。由 `prop.rational-embedding`，$\mathbb Q$ 唯一地嵌入 $K$ 和 $K'$，两个嵌入都严格保序。把 $q\in\mathbb Q$ 在 $K$ 中的像仍记作 $q$，在 $K^{\prime}$ 中的像记作 $q^{\prime}$。按 `def.real`，$q^{\prime}$ 是常值列的等价类 $[(q,q,\ldots)]$。由 `lem.archimedean` 知这两个域均具阿基米德性质，再由 `prop.archimedean-ordered-field-rational-density`，这两个有理数子域分别在所在域中稠密。

> 续见 proofs/imp.real-unique.2.md
