# Euler 乘积　`thm.euler-product`
Euler 乘积：$\zeta(s) = \prod_{p}\bigl(1 - p^{-s}\bigr)^{-1}$（$\operatorname{Re}s > 1$）
layer 32 · 定理 · 数论函数与素数分布 · 数论+数学分析
[在星图里打开](../#n=thm.euler-product)　·　[节点索引](../index.md)

一般结论 · [Dirichlet L 函数的 Euler 乘积](./prop.dirichlet-euler-product.md)

令 $\mathcal P$ 表示所有正素数的集合。对 $\operatorname{Re}s>1$，

$$\zeta(s)=\prod_{p\in\mathcal P}\frac{1}{1-p^{-s}},$$

右端指部分积 $\prod_{p\le N}(1-p^{-s})^{-1}$ 在 $N\to\infty$ 时的极限，这个极限不为零。乘积绝对收敛，即 $\sum_{p}|(1-p^{-s})^{-1}-1|<\infty$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.euler-product.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.euler-product.5.md)

refs: Apostol, Introduction to Analytic Number Theory, Ch. 11；A. V. Sutherland, 18.785 Number Theory I, Fall 2025, Lecture 16, Theorem 16.2, pp. 1–2, https://math.mit.edu/classes/18.785/2025/LectureNotes16.pdf

> 说明见 `notes/thm.euler-product.md`

引用：`thm.euler-product`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
