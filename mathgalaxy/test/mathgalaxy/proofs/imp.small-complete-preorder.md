# 用一对平行态射造出过多的态射
`imp.small-complete-preorder` · 推出 · strong 边 · 根 `../`

`def.category` 范畴 + `def.product` 积 / 余积 + `thm.cantor` Cantor 定理 + `prop.preorder-as-category` 预序集就是「Hom 至多一元」的小范畴 → `prop.small-complete-preorder` 小完备范畴是预序

设有两条不同的态射 $f,g:X\to Y$。记 $M$ 为 $\mathcal D$ 的全体态射组成的集合。因 $\mathcal D$ 是小范畴，$M$ 是小集，故可取积 $P=\prod_{m\in M}Y$，投影记为 $p_m:P\to Y$。

对每个子集 $S\subseteq M$，由积的泛性质有唯一的 $h_S:X\to P$，当 $m\in S$ 时 $p_mh_S=f$，当 $m\notin S$ 时 $p_mh_S=g$。若 $S\ne T$，取恰好属于其中一个的 $m$，则 $p_mh_S\ne p_mh_T$，从而 $h_S\ne h_T$。于是 $S\mapsto h_S$ 是从幂集 $\mathcal P(M)$ 到 $M$ 的单射。把 $h_S$ 送回 $S$，把 $M$ 的其余元素都送到 $\emptyset$，就得到 $M\to\mathcal P(M)$ 的满射，与 `thm.cantor` 矛盾。所以任意两个对象之间至多有一条态射。

> 续见 proofs/imp.small-complete-preorder.2.md
