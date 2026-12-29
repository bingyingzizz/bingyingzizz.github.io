# 分裂引理　`prop.split-exact-biproduct`
截面与收缩刻画短正合列的分裂
layer 21 · 命题 · 加法与阿贝尔范畴 · 同调代数
[在星图里打开](../#n=prop.split-exact-biproduct)　·　[节点索引](../index.md)

所属主题 · [分裂短正合列](./def.split-exact.md)

在阿贝尔范畴中，设 $0\to A\xrightarrow{i} B\xrightarrow{p} C\to0$ 是短正合列。下列条件等价。

1. 该列分裂。
2. $p$ 有截面 $s:C\to B$，即 $ps=1_C$。
3. $i$ 有收缩 $r:B\to A$，即 $ri=1_A$。

给定其中一个分裂映射，总可唯一选取另一个使 $ir+sp=1_B$。此时 $(i,s):A\oplus C\to B$ 是与给定列相容的同构。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.split-exact-biproduct.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.split-exact-biproduct.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025-03-10), Exercise 5.7, p. 102

引用：`prop.split-exact-biproduct`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
