# 幂级数的逐项运算　`thm.power-series-analytic`　·　续页（第 2 页）
[在星图里打开](../#n=thm.power-series-analytic)　·　第 1 页 [nodes/thm.power-series-analytic.md](./thm.power-series-analytic.md)

## 陈述（续）
设系数为实数或复数，$x,x_0\in\mathbb R$，$f(x) := \sum_{n=0}^{\infty} a_n (x - x_0)^{n}$ 的收敛半径为 $R > 0$。则：

- 在 $|x - x_0| < R$ 内 $f$ 连续，而且原级数在每个 $[x_0 - r, x_0 + r]$（$0\le r<R$）上**一致收敛**；
- $f$ 在 $|x - x_0| < R$ 内可导，且**逐项求导**给出导数，收敛半径仍是 $R$：

$$f'(x) = \sum_{n=1}^{\infty} n\, a_n (x - x_0)^{n-1}$$

- 在 $|x-x_0|<R$ 内可**逐项积分**，收敛半径仍是 $R$：
$$\int_{x_0}^x f(t)\,dt=\sum_{n=0}^{\infty}\frac{a_n}{n+1}(x-x_0)^{n+1}.$$
复值函数的导数和积分按实部、虚部分别计算。

> 续见 [nodes/thm.power-series-analytic.3.md](./thm.power-series-analytic.3.md)
