# 归纳原理与递推定义　`thm.induction`
归纳原理 / 递推定义
layer 6 · 定理 · 数系的构造 · 集合论
[在星图里打开](../#n=thm.induction)　·　[节点索引](../index.md)

设 $\omega$ 是最小归纳集（即 $\mathbb{N}$）。

**(i) 归纳原理**：若 $S \subseteq \omega$ 满足

$$\emptyset \in S, \qquad x \in S \implies x \cup \{x\} \in S$$

则 $S = \omega$。

**(ii) 递推定义**：给定集合 $A$、元素 $a_0 \in A$ 与函数 $F : A \to A$，存在**唯一**的函数 $g : \omega \to A$ 使

$$g(\emptyset) = a_0, \qquad g(x \cup \{x\}) = F(g(x)) \quad \forall x \in \omega$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.induction.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./thm.induction.3.md)

refs: K. Kunen, Set Theory (1980), I.7, Theorem 7.16(4), p. 19（归纳法）；I.9, Theorem 9.3, p. 25 及 p. 27 的自然数特例（递归，图中另证）

> 说明见 `notes/thm.induction.md`

引用：`thm.induction`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
