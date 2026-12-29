# Cayley 定理　`thm.cayley`
定理（Cayley）：每个群都是置换群
layer 21 · 定理 · 群作用与置换 · 抽象代数
[在星图里打开](../#n=thm.cayley)　·　[节点索引](../index.md)

设 $G$ 是群。**左乘作用**给出单射群同态

$$\rho : G \hookrightarrow \operatorname{Sym}(G), \qquad \rho(g)(h) := gh$$

特别地，对有限群，$|G| = n$ 时 $G$ 同构于 $S_n$ 的一个子群。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.cayley.2.md)

refs: J. S. Milne, Group Theory, v4.01, Theorem 1.22, p. 16；Lang, Algebra, Ch. I §5；Dummit–Foote, Abstract Algebra, §4.1

## 说明
用群本身做被作用的集合，便能把每个群元素表示成一个置换。这个集合的大小未必最小。例如 $S_3$ 本来就忠实地作用在三个字母上，而左乘作用把它嵌入 $S_6$，所用的六个点是六个置换本身。

引用：`thm.cayley`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
