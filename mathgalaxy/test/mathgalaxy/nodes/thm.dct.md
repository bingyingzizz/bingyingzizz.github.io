# 控制收敛定理　`thm.dct`
控制收敛定理
layer 33 · 定理 · 积分 · 实变函数+数学分析
[在星图里打开](../#n=thm.dct)　·　[节点索引](../index.md)

特例 · [可积控制下的几乎处处收敛蕴含 L¹ 收敛](./cor.dominated-L1-convergence.md)

固定测度空间 $(X,\mathcal M,\mu)$。设 $\{f_n\} \subseteq L^1$，$f$ **可测**，$f_n \to f$ a.e.，且存在**非负控制函数** $g \in L^1$ 使

$$|f_n| \le g\quad  \text{a.e.}\quad  \forall n$$

则 $f \in L^1$ 且

$$\int f = \lim_{n\to\infty} \int f_n$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.dct.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.dct.4.md)

refs: Rudi Weikard, Real Analysis, MA 645/646 (2024), §1.2.8, p. 6；Folland, Real Analysis, Theorem 2.24

外部：Wikipedia https://en.wikipedia.org/wiki/Dominated_convergence_theorem · Mathlib https://leanprover-community.github.io/mathlib4_docs/Mathlib/MeasureTheory/Integral/DominatedConvergence.html

> 说明见 `notes/thm.dct.md`

引用：`thm.dct`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
