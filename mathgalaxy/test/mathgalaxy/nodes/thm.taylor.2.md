# Taylor 公式　`thm.taylor`　·　续页（第 2 页）
[在星图里打开](../#n=thm.taylor)　·　第 1 页 [nodes/thm.taylor.md](./thm.taylor.md)

## 陈述（续）
设 $a<b$，$n\ge0$ 为整数，实值函数 $f$ 在 $[a, b]$ 上有 $n$ 阶连续导数（端点取单侧导数）、在 $(a, b)$ 内 $n+1$ 阶可导，取 $x_0 \in [a, b]$。则对每个 $x \in [a, b]$，$x \ne x_0$，存在严格介于 $x_0$ 与 $x$ 之间的 $\xi$，使

$$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^{k} + \frac{f^{(n+1)}(\xi)}{(n+1)!}\,(x - x_0)^{n+1}$$

右边第二项叫 **Lagrange 余项**。

> 续见 [nodes/thm.taylor.3.md](./thm.taylor.3.md)
