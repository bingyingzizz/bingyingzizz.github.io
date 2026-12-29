# 子模　`def.submodule`
子模：对环作用封闭的加法子群
layer 9 · 定义 · 模、子模与商模 · 抽象代数
[在星图里打开](../#n=def.submodule)　·　[节点索引](../index.md)

特例 · [子空间](./def.subspace.md)

设 $A$ 是含幺环，$M$ 是 $A$-模。加法子群 $N \subseteq M$ 若满足
$a \cdot n \in N \qquad \text{for all } a \in A,\ n \in N,$
则称 $N$ 是 $M$ 的 **$A$-子模**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.submodule.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.submodule.3.md)

refs: Lang, Algebra, Ch. III；Atiyah–Macdonald, Introduction to Commutative Algebra, Ch. 2；V. Astier, Ring Theory, MATH 40630, Definition 2.2, p. 18, https://maths.ucd.ie/~astier/math40630/notes.pdf

## 说明
只对加法和取负封闭还不够。例如 $\mathbb Z$ 是 $\mathbb Q$ 的加法子群，却不含 $\tfrac12\cdot1$，故不是 $\mathbb Q$ 的 $\mathbb Q$-子模。把子模中的元素都视为零得到 `def.quotient-module`。

引用：`def.submodule`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
