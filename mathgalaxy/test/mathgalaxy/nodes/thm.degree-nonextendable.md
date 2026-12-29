# 度非零的映射不能延拓到球　`thm.degree-nonextendable`
若 $f : S^{n-1} \to S^{n-1}$ 可延拓为 $\overline{B^{n}} \to S^{n-1}$，则 $\deg f = 0$
layer 33 · 定理 · 同调群 · 拓扑学
[在星图里打开](../#n=thm.degree-nonextendable)　·　[节点索引](../index.md)

设 $n \ge 1$，$f : S^{n-1} \to S^{n-1}$ 连续（度见 `def.degree`）。若存在连续映射 $F : \overline{B^{n}} \to S^{n-1}$ 使 $F|_{S^{n-1}} = f$，则

$\deg f = 0.$

等价地：$\deg f \ne 0$ 的映射**不能**延拓为 $\overline{B^{n}} \to S^{n-1}$ 的连续映射。特别地，闭球没有到边界球面的收缩映射。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.degree-nonextendable.2.md)

refs: A. Hatcher, Algebraic Topology, §2.2, p. 134（由度的同伦不变性推得）

## 说明
二维恒等映射的结论是 `thm.no-retraction-disk`，那里给出独立的基本群证明。

$n=1$ 时，区间 $[-1,1]$ 连通，而 $S^0$ 离散，任何连续延拓都只能是常值映射。

引用：`thm.degree-nonextendable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
