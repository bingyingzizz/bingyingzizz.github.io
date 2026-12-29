# 取第一个分歧点，再比较序型
`imp.wellorder-comparison` · 推出 · strong 边 · 根 `../`

`def.wellorder` 良序集 + `def.order-iso` 序同构 + `lem.wellorder-initial-segment` 良序的初始段引理 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-trichotomy` 序数可比 + `lem.ordinal-elements` 序数的元素与传递子集 → `thm.wellorder-comparison` 良序集的比较

记两个良序相应的严格序为 $\prec$ 和 $\sqsubset$，并记 $V_{<v}=\{x\in V:x\prec v\}$，$W_{<w}=\{y\in W:y\sqsubset w\}$。

**第 1 条。** 设 $f,g:V\to W$ 都是序同构且 $f\ne g$。由良序性，取最小的 $v\in V$ 使 $f(v)\ne g(v)$。序同构把 $V_{<v}$ 映满 $f(v)$ 之前的全体元素，所以 $f[V_{<v}]=W_{<f(v)}$，同样 $g[V_{<v}]=W_{<g(v)}$。$f$ 与 $g$ 在 $V_{<v}$ 上相同，故 $W_{<f(v)}=W_{<g(v)}$。由全序性，不妨设 $f(v)\sqsubset g(v)$，则 $f(v)\in W_{<g(v)}=W_{<f(v)}$，与严格序非自反矛盾。取 $W=V$，恒等映射就是唯一的序同构。

> 续见 proofs/imp.wellorder-comparison.2.md
