# 层挠集　`def.sheaf-torsor`
群层的挠集（torsor under a sheaf of groups）
layer 14 · 定义 · 层上同调 · 同调代数+抽象代数
[在星图里打开](../#n=def.sheaf-torsor)　·　[节点索引](../index.md)

在一个景上，设 $G$ 是群层，即每个 $G(U)$ 都是群，限制映射是群同态，底层集合满足层条件。设 $P$ 是集合值层，每个 $G(U)$ 在 $P(U)$ 上右作用，且作用与限制映射相容。

称 $P$ 是**右 $G$ 层挠集**，如果满足以下两条。

1. 每当 $P(U)$ 非空，它就是 $G(U)$ 的群挠集。也就是说，对任意 $x,y\in P(U)$，恰有一个 $g\in G(U)$ 使 $x\cdot g=y$。
2. 对每个 $U$，都有覆盖 $\{U_i\to U\}$ 使每个 $P(U_i)$ 非空。用覆盖筛表述，就是所有使 $P(V)$ 非空的箭头 $V\to U$ 组成覆盖筛。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.sheaf-torsor.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.sheaf-torsor.3.md)

refs: The Stacks Project, Definition 21.4.1, §21.4 (Tag 03AG)，这里采用右作用。

> 说明见 `notes/def.sheaf-torsor.md`

引用：`def.sheaf-torsor`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
