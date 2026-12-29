# Poincaré 引理　`lem.poincare-lemma`　·　续页（第 2 页）
[在星图里打开](../#n=lem.poincare-lemma)　·　第 1 页 [nodes/lem.poincare-lemma.md](./lem.poincare-lemma.md)

## 陈述（续）
**在做什么**：给「闭形式何时恰当」一个干净的回答 —— 在星形开集上，$k \ge 1$ 时闭就必恰当。所以上同调不是分析现象，是拓扑现象。

设 $U \subseteq \mathbb{R}^{n}$ 是**星形**开集：存在 $p_{0} \in U$ 使对每个 $x \in U$，线段 $\{p_{0} + t(x - p_{0}) : t \in [0,1]\}$ 整段落在 $U$ 里。则对 $k \ge 1$，

$$\mathrm{d}\omega = 0 \implies \exists\ \eta \in \Omega^{k-1}(U)\ \text{such that}\ \omega = \mathrm{d}\eta .$$

等价地说：$H^{k}_{\mathrm{dR}}(U) = 0$ 对一切 $k \ge 1$ 成立；而 $H^{0}_{\mathrm{dR}}(U) = \mathbb{R}$（星形区域连通）。

同一论证适用于具有光滑收缩同伦的开集。星形开集可用直线收缩；若只给定连续收缩，则须另行证明可以光滑化。

> 续见 [nodes/lem.poincare-lemma.3.md](./lem.poincare-lemma.3.md)
