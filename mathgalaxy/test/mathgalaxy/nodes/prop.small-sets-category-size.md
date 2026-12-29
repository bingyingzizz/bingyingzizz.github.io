# 集合范畴的大小　`prop.small-sets-category-size`
小集合的范畴局部小，但本身不小
layer 8 · 命题 · 范畴与图 · 范畴论
[在星图里打开](../#n=prop.small-sets-category-size)　·　[节点索引](../index.md)

所属主题 · [集合范畴 Set](./def.category-of-sets.md)

固定非空宇宙 $U$。集合范畴 $\mathbf{Set}_U$ 局部 $U$-小，却不是 $U$-小范畴。若另一宇宙 $V$ 满足 $U\in V$，则 $\mathbf{Set}_U$ 是 $V$-小范畴。

## 为什么成立（入边，证明在 proofs/）
- [`prop.universe-closure`](../nodes/prop.universe-closure.md) 小集合的封闭性 + [`thm.noself`](../nodes/thm.noself.md) 无自属集合：分别计算对象集、态射集和每个 Hom 集　[proofs/imp.small-sets-category-size.md](../proofs/imp.small-sets-category-size.md)

- …另有入边，续页见 [第 2 页](./prop.small-sets-category-size.2.md)

refs: SGA 4, tome 1, Exposé I, §0 (U1–U4 et conséquences); §1, Définition 1.1 et Remarque 1.1.2（局部小的条件）.；N. Bourbaki, Univers, SGA 4, tome 1, Exposé I, appendice, §1, Définition 1.

引用：`prop.small-sets-category-size`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
