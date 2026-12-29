# 比较两种拓扑的开集
`imp.ktx-colimit` · 推出 · strong 边 · 根 `../`

`def.category-of-topological-spaces` 拓扑空间范畴 Top + `def.limit` 极限/余极限 + `def.k-topology` k-开、k-闭与 k-拓扑 → `prop.ktx-colimit` kX 是紧空间的余极限

按 `def.k-topology`，$U \subseteq kX$ 开 $\iff$ 对**每个**连续 $g : S \to X$（$S$ 紧 Hausdorff），$g^{-1}(U)$ 在 $S$ 中开。
按 `def.category-of-topological-spaces` 和 `def.limit`，一张拓扑空间图 $\mathcal{D}$ 的余极限 $L$ 的拓扑可在集合余极限上按下述方式给出。这个条件对任意并与有限交封闭，使所有结构映射连续，并保证相容的连续映射族唯一诱导的集合映射连续：$U \subseteq L$ 开 $\iff$ 对图上每个对象的「余射」$D_{i} \to L$，$U$ 的拉回在 $D_{i}$ 中开。
把图取成「对象 = 全体连续映射 $g : S \to X$；态射 = 使三角形交换的连续映射」：底集的余极限恰是 $X$ 的底集。每个点由单点空间的映射给出，同像的两点经这个单点对象到相应对象的箭头被识别

> 续见 proofs/imp.ktx-colimit.2.md
