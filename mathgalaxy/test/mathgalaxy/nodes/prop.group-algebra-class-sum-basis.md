# 群代数中心的类和基　`prop.group-algebra-class-sum-basis`
有限群代数的中心以共轭类和为基
layer 14 · 命题 · 群上同调 · 同调代数+抽象代数
[在星图里打开](../#n=prop.group-algebra-class-sum-basis)　·　[节点索引](../index.md)

所属主题 · [群环](./def.group-ring.md)

设 $G$ 是有限群、$F$ 是任意域。对 $G$ 的每个共轭类 $C$，令 $z_C=\sum_{g\in C}g\in F[G]$。全体 $z_C$ 构成群代数中心 $Z(F[G])$ 的一组 $F$-基。特别地，$\dim_F Z(F[G])$ 等于 $G$ 的共轭类数。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.group-algebra-class-sum-basis.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.group-algebra-class-sum-basis.4.md)

refs: P. Etingof et al., Introduction to representation theory, arXiv:0901.0827v5, Theorem 3.5 and Corollary 3.6, p. 34（类和计数的应用；任意域情形直接比较系数）

## 说明
不要求域代数闭，也不要求群阶在域中可逆。半单分解用到更强的假设，见 `thm.character-basis`。

引用：`prop.group-algebra-class-sum-basis`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
