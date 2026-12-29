# 根式塔　`def.radical-tower`
根式塔
layer 15 · 定义 · 分圆域、Kummer 与根式可解 · 抽象代数
[在星图里打开](../#n=def.radical-tower)　·　[节点索引](../index.md)

以`def.field` $F$ 为底的**根式塔**是一条有限域链 $F=K_0\subseteq K_1\subseteq\cdots\subseteq K_r$，其中每个相邻的域扩张 $K_i/K_{i-1}$ 都是根式步（$1\le i\le r$）。称 $K_r$ 为顶域。允许 $r=0$，这时顶域就是 $F$。

## 为什么成立（入边，证明在 proofs/）
- [`def.field`](../nodes/def.field.md) 域：用到了定义 域　[proofs/dep.field-for-radical-tower-115.md](../proofs/dep.field-for-radical-tower-115.md)

- …另有入边，续页见 [第 2 页](./def.radical-tower.2.md)

## 它能推出什么 / 谁在用它
- ⇒ [`thm.quintic-unsolvable`](../nodes/thm.quintic-unsolvable.md) 五次方程无通用根式公式

- …另有出边，续页见 [第 3 页](./def.radical-tower.3.md)

refs: J. S. Milne, Fields and Galois Theory, v5.10, p. 45, Solvability of equations (a)（允许空塔与相等层）

引用：`def.radical-tower`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
