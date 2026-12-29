# 滤过范畴可换成有向集　`prop.filtered-directed`
滤过 $\implies$ 存在共尾的有向集
layer 15 · 命题 · 图与极限 · 范畴论
[在星图里打开](../#n=prop.filtered-directed)　·　[节点索引](../index.md)

对任意小滤过范畴 $I$，存在有向集 $J$ 和共尾函子 $u:J\to I$。这里的**有向集**指任意两元都有共同上界的非空偏序集，它按序关系看作范畴。对任意图 $D:I\to\mathcal C$，$\varinjlim_J(D\circ u)$ 存在当且仅当 $\varinjlim_I D$ 存在，此时两者典范同构。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.filtered-directed.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics, Proposition 1.4.2, p. 26 (statement, proof omitted in source)；The Stacks Project, Lemma 4.21.5 (Tag 0032) (cofinal directed replacement)

## 说明
这样可将小滤过余极限的计算化归到有向集。有向集只要求任意两元有共同上界，不必是一条链。选择各阶段的对象时，还要同时保证所有过渡态射相容。

引用：`prop.filtered-directed`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
