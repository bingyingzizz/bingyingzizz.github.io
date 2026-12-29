# 良序集上的超限归纳　`thm.wellorder-induction`
良序集上的超限归纳原理
layer 8 · 定理 · 序数与超限 · 集合论
[在星图里打开](../#n=thm.wellorder-induction)　·　[节点索引](../index.md)

设 $(W,\preceq)$ 是良序集，$W_{<w}=\{v\in W:v\prec w\}$。若 $S\subseteq W$ 且每个 $w\in W$ 都满足
$$W_{<w}\subseteq S\implies w\in S,$$
则 $S=W$。

## 为什么成立（入边，证明在 proofs/）
- [`def.wellorder`](../nodes/def.wellorder.md) 良序集：取反例集的最小元　[proofs/imp.wellorder-induction.md](../proofs/imp.wellorder-induction.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.wellorder-induction.3.md)

refs: A. Marks, Set Theory (2026-01-31), §6, Lemma 6.2, p. 30（良基关系上的超限归纳，现取良序关系）

- …另有入边，续页见 [第 2 页](./thm.wellorder-induction.2.md)

## 说明
空良序集也满足这一结论。若 $w$ 是最小元，则前段为空，归纳条件立即要求 $w\in S$。应用到每个序数的后继序数可得到 `thm.ordinal-induction` 中对所有序数的归纳。

引用：`thm.wellorder-induction`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
