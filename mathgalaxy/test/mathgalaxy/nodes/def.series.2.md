# 级数收敛　`def.series`　·　续页（第 2 页）
[在星图里打开](../#n=def.series)　·　第 1 页 [nodes/def.series.md](./def.series.md)

## 陈述（续）
给定实数列或复数列 $\{a_n\}$，令**部分和** $s_N := \sum_{n=1}^{N} a_n$。

称级数 $\sum_{n=1}^{\infty} a_n$ **收敛**，当且仅当部分和数列 $\{s_N\}$ 收敛，此时记

$$\sum_{n=1}^{\infty} a_n := \lim_{N \to \infty} s_N$$

这里在 $\mathbb R$ 或 $\mathbb C$ 上取距离 $|z-w|$，复数情形的 $|\cdot|$ 是模。$\{s_N\}$ 收敛到 $s$，就是误差组成的实数列满足 $|s_N-s|\to0$，其中 $s$ 相应地取实数或复数。

**非负项级数**（$a_n \ge 0$）的部分和递增。无论是否收敛，都在扩充实数中规定

$$\sum_{n=1}^{\infty} a_n = \sup_N s_N \in [0, +\infty]$$

上确界有限时，由 `thm.monotone-convergence`，级数收敛，且这个值就是部分和的极限。上确界为 $+\infty$ 时级数发散。

> 续见 [nodes/def.series.3.md](./def.series.3.md)
