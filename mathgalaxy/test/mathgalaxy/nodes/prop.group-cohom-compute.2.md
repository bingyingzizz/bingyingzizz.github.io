# 用标准消解计算群上同调　`prop.group-cohom-compute`　·　续页（第 2 页）
[在星图里打开](../#n=prop.group-cohom-compute)　·　第 1 页 [nodes/prop.group-cohom-compute.md](./prop.group-cohom-compute.md)

## 陈述（续）
设 $R$ 是交换含幺环，$G$ 是群，$M$ 是左 $R[G]$-模，$B_\bullet$ 是平凡左模 $R$ 的标准消解。取 $R=\mathbb Z$ 时，这就是带有左 $G$-作用的阿贝尔群，作用由群自同构给出。令

$$C^{n}(G, M) := \operatorname{Hom}_{R[G]}\bigl(B_{n},\ M\bigr) \;\cong\; \bigl\{\, c : G^{n} \to M \,\bigr\}$$

（$C^{0}(G, M) = M$，约定 $G^{0}$ 是单点集），微分

$$(\delta c)(g_{1}, \cdots, g_{n+1}) := g_{1} c(g_{2}, \cdots, g_{n+1}) + \sum_{i=1}^{n} (-1)^{i} c(g_{1}, \cdots, g_{i} g_{i+1}, \cdots, g_{n+1}) + (-1)^{n+1} c(g_{1}, \cdots, g_{n}) .$$

则 $H^{n}(G, M) \cong H^{n}\bigl(C^{\bullet}(G, M)\bigr)$ 对一切 $n \ge 0$ 成立。

> 续见 [nodes/prop.group-cohom-compute.3.md](./prop.group-cohom-compute.3.md)
