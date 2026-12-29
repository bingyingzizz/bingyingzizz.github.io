# Sylow 定理　`thm.sylow`
Sylow 定理与子群计数
layer 25 · 定理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=thm.sylow)　·　[节点索引](../index.md)

设有限群 $G$ 的阶为 $p^a m$，其中 $p$ 为素数，$a$ 为非负整数，$m$ 为正整数，$p\nmid m$。对任一 Sylow $p$-子群 $P$，记 $n_p=|\operatorname{Syl}_p(G)|$，则
$$n_p=[G:N_G(P)],\qquad n_p\mid m,\qquad n_p\equiv1\pmod p.$$
特别地，$P$ 正规当且仅当 $n_p=1$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.sylow.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.sylow.5.md)

refs: J. S. Milne, Group Theory, v4.01, Theorem 5.6(b) and Corollary 5.8, pp. 79–80（计数与正规性）；Example 4.6 and Corollary 4.8, pp. 60–61（共轭作用下的轨道计数）

## 说明
先看 `prop.sylow-existence`，再看 `prop.sylow-containment`。计数时分别让整个群和其中一个 Sylow 子群作用在同一个集合上。

引用：`thm.sylow`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
