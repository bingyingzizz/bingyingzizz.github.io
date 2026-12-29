# Baire 拓扑向量空间的一致有界　`thm.ubp-baire-tvs`
Baire 拓扑向量空间上逐点有界的连续线性映射族等度连续
layer 25 · 定理 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=thm.ubp-baire-tvs)　·　[节点索引](../index.md)

特例 · [共鸣定理](./thm.ubp.md)

设 $X$ 是拓扑向量空间且为 Baire 空间，$Y$ 是同一标量域上的赋范空间。设 $\{T_i:X\to Y\}_{i\in I}$ 是连续线性映射族，并且对于每个 $x\in X$，$\sup_{i\in I}\|T_ix\|<\infty$。则它在 $X$ 上等度连续：对任意 $\varepsilon>0$，有零的开邻域 $U$，使得
$\|T_ix\|<\varepsilon\qquad (x\in U,\ i\in I).$
若 $X$ 本身赋范，则此等度连续条件等价于 $\sup_{i\in I}\|T_i\|<\infty$。空映射族的断言自动成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.ubp-baire-tvs.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed. (1991), §2.3 and Theorems 2.5–2.6, pp. 43–45 (normed target restriction; Baire proof rewritten); https://cs.mcgill.ca/~akroit/math/analysis/Rudin%20Functional%20Analysis.pdf

> 说明见 `notes/thm.ubp-baire-tvs.md`

引用：`thm.ubp-baire-tvs`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
