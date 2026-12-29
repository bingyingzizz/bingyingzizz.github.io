# 基点变换　`prop.pi1-basepoint`　·　续页（第 2 页）
[在星图里打开](../#n=prop.pi1-basepoint)　·　第 1 页 [nodes/prop.pi1-basepoint.md](./prop.pi1-basepoint.md)

## 陈述（续）
设 $\gamma : [0, 1] \to X$ 是从 $x_{0}$ 到 $x_{1}$ 的道路，$\bar{\gamma}$ 是它的反向道路。定义

$$\Pi_{\gamma} : \pi_{1}(X, x_{0}) \longrightarrow \pi_{1}(X, x_{1}),$$
$$\Pi_{\gamma}([\alpha]) := [\bar{\gamma} * \alpha * \gamma].$$

则 $\Pi_{\gamma}$ 是**群同构**，且 $\Pi_{\bar{\gamma}} = \Pi_{\gamma}^{-1}$。

若 $\gamma'$ 是另一条从 $x_{0}$ 到 $x_{1}$ 的道路，令 $g := [\bar{\gamma}' * \gamma] \in \pi_{1}(X, x_{1})$，则

$$\Pi_{\gamma'} = \operatorname{ad}_{g} \circ \Pi_{\gamma},\qquad \operatorname{ad}_{g}(u) := g\,u\,g^{-1}.$$

即：不同的道路给出的同构**只差一个内自同构**。

> 续见 [nodes/prop.pi1-basepoint.3.md](./prop.pi1-basepoint.3.md)
