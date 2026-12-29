# 网收敛与滤子收敛等价
`eq.net-filter` · 推出 · strong 边 · 根 `../`

`def.net` 网 + `def.filter` 滤子 + `def.topological-convergence` 极限（滤子/网） → `prop.net-tail-filter-convergence` 网与尾滤子的收敛等价

**从网到滤子**

设 $(x_{\lambda})_{\lambda \in \Lambda}$ 是网。令

$$\mathcal{F} := \bigl\{\, A \subseteq X : \exists \lambda_{0},\ \forall \lambda \ge \lambda_{0},\ x_{\lambda} \in A \,\bigr\} ,$$

即「网最终落在其中」的集合族。

**验证滤子公理**：$\emptyset \notin \mathcal{F}$（指标集非空，故网的每个尾部都有值）、$X \in \mathcal{F}$。网最终落在某个集合中，也就最终落在它的超集中。

> 续见 proofs/eq.net-filter.2.md
