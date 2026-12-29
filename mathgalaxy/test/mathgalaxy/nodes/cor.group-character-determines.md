# 群特征标决定表示　`cor.group-character-determines`
特征零时群特征标决定有限群的有限维表示
layer 33 · 推论 · 特征标与特征标表 · 抽象代数
[在星图里打开](../#n=cor.group-character-determines)　·　[节点索引](../index.md)

一般结论 · [特征标决定半单表示](./thm.character-determines-semisimple.md)

设 $G$ 是有限群，$F$ 是特征零域，$V,W$ 是 $G$ 在 $F$ 上的有限维表示。它们同构当且仅当群特征标相同，即
$$V\cong W\quad\iff\quad \chi_V(g)=\chi_W(g)\quad(\forall g\in G).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.group-character-determines.2.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, §3.2, pp. 34–35, Corollary 3.7（原书采用第 7 页的代数闭约定，这里推广到任意特征零域）

## 说明
这里不要求 $F$ 代数闭。若 $F$ 的特征为 $p>0$，即使 $G$ 是平凡群，一维和 $p+1$ 维的平凡表示也有相同的特征标，因为它们在单位元处的迹都是 $1_F$。两者维数不同，因而不同构。

引用：`cor.group-character-determines`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
