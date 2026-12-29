# 多项式的根式可解性　`def.solvable-by-radicals`
多项式的根式可解性
layer 17 · 定义 · 分圆域、Kummer 与根式可解 · 抽象代数
[在星图里打开](../#n=def.solvable-by-radicals)　·　[节点索引](../index.md)

一般概念 · [一元多项式](./def.polynomial.md)
相关性质与结果 · [各根的根式塔可以合并](./lem.radical-common-tower.md)

设 $F$ 是`def.field`，$f\in F[x]$ 是非零多项式，$K$ 是它的一个分裂域。若 $K$ 中每个根都可用根式表示，就称 $f$ 在 $F$ 上**根式可解**。不同的根可以先选不同的根式塔。非零常数没有根，因而也满足条件。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.solvable-by-radicals.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./def.solvable-by-radicals.4.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, p. 45, Solvability of equations (a)–(b)（原书采用公共塔，逐根表述的等价性另证）

## 说明
合并各塔的理由见 `lem.radical-common-tower`。特征零时的 Galois 群判据见 `thm.radical-solvable`。

引用：`def.solvable-by-radicals`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
