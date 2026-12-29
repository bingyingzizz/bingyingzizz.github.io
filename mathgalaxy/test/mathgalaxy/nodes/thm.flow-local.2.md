# 局部流　`thm.flow-local`　·　续页（第 2 页）
[在星图里打开](../#n=thm.flow-local)　·　第 1 页 [nodes/thm.flow-local.md](./thm.flow-local.md)

## 陈述（续）
光滑向量场的积分曲线局部存在且唯一，并光滑地依赖起点与时间。

设 $X \in \mathfrak{X}(M)$，$p \in M$。则存在 $p$ 的开邻域 $U$、$\varepsilon > 0$ 与光滑映射 $\varphi : (-\varepsilon,\varepsilon)\times U \to M$，使

1. $\varphi_{0} = \operatorname{id}_{U}$；
2. $\dfrac{\partial}{\partial t}\varphi_{t}(q) = X\bigl(\varphi_{t}(q)\bigr)$ 对一切 $t \in (-\varepsilon,\varepsilon)$、$q \in U$ 成立；
3. **唯一性**：若两条积分曲线在同一时刻取相同值，则它们在公共定义区间上相同；
4. **局部单参数群**：$|s|, |t|, |s+t| < \varepsilon$ 且中间点都落在 $U$ 内时，$\varphi_{s+t} = \varphi_{s}\circ\varphi_{t}$。

> 续见 [nodes/thm.flow-local.3.md](./thm.flow-local.3.md)
