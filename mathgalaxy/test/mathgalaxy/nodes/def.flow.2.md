# 流　`def.flow`　·　续页（第 2 页）
[在星图里打开](../#n=def.flow)　·　第 1 页 [nodes/def.flow.md](./def.flow.md)

## 陈述（续）
向量场给出一阶微分方程。从 $p$ 出发、沿方程的解运动时间 $t$ 后到达的点记为 $\varphi_{t}(p)$，这一族映射就是流。

设 $X \in \mathfrak{X}(M)$（`def.vector-field`）。

**局部流**：$X$ 的流在开集 $U\subseteq M$ 上是光滑映射 $\varphi : \mathcal{W} \to M$，其中 $\mathcal{W} \subseteq \mathbb{R}\times U$ 是开集、$\{0\}\times U \subseteq \mathcal{W}$，**且对每个初值 $p\in U$，时间截面 $\mathcal{W}_{p} := \{t : (t,p) \in \mathcal{W}\}$ 是含 $0$ 的区间**，满足

$$\varphi(0,p) = p,\qquad \frac{\partial}{\partial t}\varphi(t,p) = X\bigl(\varphi(t,p)\bigr),$$

记 $\varphi_{t}(p) := \varphi(t,p)$。于是 $t \mapsto \varphi_{t}(p)$ 是过 $p$ 的积分曲线。

初值允许取遍 $M$ 且每条曲线都已延拓到极大区间时，称为`def.maximal-flow`。

> 续见 [nodes/def.flow.3.md](./def.flow.3.md)
