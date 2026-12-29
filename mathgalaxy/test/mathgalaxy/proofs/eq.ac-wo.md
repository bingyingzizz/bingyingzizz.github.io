# 选择公理 $\iff$ 良序定理
`eq.ac-wo` · 等价 · strong 边 · 根 `../`

`ax.choice` 选择公理 → `thm.wellordering` 良序定理

**选择公理 ⇒ 良序定理**

**按选择函数取元。** 给定集合 $X$，由 `ax.choice` 取其全体非空子集上的选择函数 $c$。考虑所有满足下述条件的良序集 $(A,\prec)$：$A\subseteq X$，且对每个 $a\in A$，记 $A_{<a}=\{x\in A:x\prec a\}$，则

$$a=c(X\setminus A_{<a}).$$

这些良序集组成集合 $\mathcal W$，因为它们可从 $\mathcal P(X)\times\mathcal P(X\times X)$ 中用 `ax.sep` 分离出来。空良序也在其中。

> 续见 proofs/eq.ac-wo.2.md
