# 道路拼接　`def.path-concatenation`　·　续页（第 2 页）
[在星图里打开](../#n=def.path-concatenation)　·　第 1 页 [nodes/def.path-concatenation.md](./def.path-concatenation.md)

## 陈述（续）
设 $X$ 是拓扑空间，$\alpha$ 是 $X$ 中从 $x_{0}$ 到 $x_{1}$ 的道路，$\beta$ 是从 $x_{1}$ 到 $x_{2}$ 的道路。它们的**拼接** $\alpha * \beta$ 先走 $\alpha$，再走 $\beta$，各用一半时间：

$$(\alpha * \beta)(t) = \alpha(2t) \quad (0 \le t \le \tfrac{1}{2}),$$
$$(\alpha * \beta)(t) = \beta(2t - 1) \quad (\tfrac{1}{2} \le t \le 1).$$

两式在 $t=\tfrac12$ 处都取值 $x_1$，由 `prop.pasting-closed-cover`，$\alpha * \beta$ 连续，因而是从 $x_{0}$ 到 $x_{2}$ 的道路。

$\alpha$ 的**反向道路**是 $\bar{\alpha}(t) := \alpha(1 - t)$，从 $x_1$ 到 $x_0$。点 $x\in X$ 处的**常值道路**是 $e_{x}(t):=x$。

> 续见 [nodes/def.path-concatenation.3.md](./def.path-concatenation.3.md)
