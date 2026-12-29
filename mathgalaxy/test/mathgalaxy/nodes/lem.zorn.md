# Zorn 引理　`lem.zorn`
Zorn 引理（Zorn's Lemma）
layer 7 · 引理 · 选择原理 · 序理论+集合论
[在星图里打开](../#n=lem.zorn)　·　[节点索引](../index.md)

设 $(P,\preceq)$ 是偏序集。若每条链在 $P$ 中都有上界，空链也计入，则 $P$ 有极大元。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 3 页](./lem.zorn.3.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./lem.zorn.5.md)

## English abstract · reviewed by Codex/localize (2026-12-17) · Chinese is authoritative
> English abstract 续见 [第 2 页](./lem.zorn.2.md)

refs: Zorn (1935)；K. Brown, Zorn’s Lemma (Cornell, 2009), Theorem 1；A. Marks, Set Theory (2026-01-31), Lemma 8.2

外部：Wikipedia https://en.wikipedia.org/wiki/Zorn%27s_lemma · nLab https://ncatlab.org/nlab/show/Zorn%27s+lemma · Mathlib https://leanprover-community.github.io/mathlib4_docs/Mathlib/Order/Zorn.html

## 说明
空链的每个上界都是 $P$ 的元素，因此条件已蕴含 $P\ne\emptyset$。若只对非空链要求有上界，就要另行假设 $P$ 非空。极大元可以有多个，也不必支配所有元素。

引用：`lem.zorn`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
