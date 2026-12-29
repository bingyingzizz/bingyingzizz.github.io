# 逐点极限的范数界　`cor.ubp-pointwise-limit`
逐点收敛的有界算子列，极限有界且 $\|u\| \le \liminf \|u_n\|$
layer 26 · 推论 · Baire 纲与三大定理 · 泛函分析
[在星图里打开](../#n=cor.ubp-pointwise-limit)　·　[节点索引](../index.md)

设 $E$ 是 Banach 空间，$F$ 为同一标量域上的赋范空间，$u_n \in B(E, F)$，且存在映射 $u:E\to F$，对每个 $x \in E$ 有 $u_n x \to u x$（逐点收敛）。则 $u \in B(E, F)$，并且

$$\|u\| \le \liminf_{n \to \infty} \|u_n\| .$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./cor.ubp-pointwise-limit.2.md)

refs: W. Rudin, Functional Analysis, 2nd ed., Theorem 2.8, p. 46（逐点极限的连续性）；H. Brezis, Functional Analysis, Sobolev Spaces and Partial Differential Equations, Corollary 2.3(c), p. 33（下极限估计，原书两空间均完备，这里已假设逐点极限在值域中存在）

> 说明见 `notes/cor.ubp-pointwise-limit.md`

引用：`cor.ubp-pointwise-limit`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
