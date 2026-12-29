# 连续点集是稠密 Gδ 集　`thm.pointwise-limit-continuity`
连续函数点态极限的连续点集
layer 23 · 定理 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=thm.pointwise-limit-continuity)　·　[节点索引](../index.md)

设 $X$ 是 Baire 空间，$E$ 是度量空间，连续映射列 $f_n:X\to E$ 逐点收敛到 $f$。则 $f$ 的全体连续点组成的集合 $\operatorname{cont}(f)$ 是 $X$ 中的稠密 $G_\delta$ 集。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.pointwise-limit-continuity.2.md)

refs: A. Freire, Notes on Baire’s Theorem, pp. 5–6, Theorem and Lemma（讲义设 Hausdorff，用闭覆盖证明稠密性。这里不需分离性，另用像的直径刻画所有连续点）

## 说明
逐点极限可能有间断点。例如 $x^n$ 在 $[0,1]$ 上的逐点极限恰在 $1$ 处不连续。连续点集为 $G_\delta$ 只涉及局部振幅，稠密性则使用 Baire 性。

引用：`thm.pointwise-limit-continuity`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
