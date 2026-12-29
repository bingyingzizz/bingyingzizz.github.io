# 图卡　`def.manifold-chart`　·　续页（第 2 页）
[在星图里打开](../#n=def.manifold-chart)　·　第 1 页 [nodes/def.manifold-chart.md](./def.manifold-chart.md)

## 陈述（续）
图卡给一块开集上的点指定坐标。两个坐标邻域相交时，转移映射描述同一点的两组坐标之间的关系。

设 $M$ 是拓扑空间，$n \ge 0$。

$M$ 上的一张 **$n$ 维图卡**（坐标卡）是二元组 $(U,\varphi)$，其中 $U \subseteq M$ 是开集，$\varphi : U \to \varphi(U) \subseteq \mathbb{R}^{n}$ 是同胚（要求 $\varphi(U)$ 在 $\mathbb{R}^{n}$ 里开）。

$U$ 叫**坐标邻域**，$\varphi$ 叫**坐标映射**；

分量 $x^{i} := \varphi^{i}$ 叫**局部坐标**；合起来给出坐标映射 $p \mapsto \bigl(x^{1}(p),\ldots,x^{n}(p)\bigr)$。

$n = 0$ 时 $\mathbb{R}^{0}$ 是单点，非空图卡的定义域是单点开集。

两张卡 $(U,\varphi)$、$(V,\psi)$ 的**转移映射**是

$$\psi \circ \varphi^{-1} : \varphi(U \cap V) \longrightarrow \psi(U \cap V),$$

> 续见 [nodes/def.manifold-chart.3.md](./def.manifold-chart.3.md)
