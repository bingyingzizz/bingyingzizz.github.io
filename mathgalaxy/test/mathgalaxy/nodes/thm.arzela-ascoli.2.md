# Arzelà–Ascoli 定理　`thm.arzela-ascoli`　·　续页（第 2 页）
[在星图里打开](../#n=thm.arzela-ascoli)　·　第 1 页 [nodes/thm.arzela-ascoli.md](./thm.arzela-ascoli.md)

## 陈述（续）
设度量空间 $X$ 是紧空间，$\mathcal{F} \subset C(X)$（实值或复值连续函数，取一致范数）满足

1. **一致有界**：存在 $M$ 使 $|f(x)| \le M$ 对一切 $f \in \mathcal{F}$、$x \in X$ 成立；
2. **等度连续**：$\forall \varepsilon > 0$ 存在 $\delta > 0$，使 $d(x, y) < \delta$ 时 $|f(x) - f(y)| < \varepsilon$ 对**一切** $f \in \mathcal{F}$ 同时成立。

则 $\mathcal{F}$ 在 $C(X)$ 中**相对紧**：$\mathcal{F}$ 中每个序列都有在一致范数下收敛的子列。

> 续见 [nodes/thm.arzela-ascoli.3.md](./thm.arzela-ascoli.3.md)
