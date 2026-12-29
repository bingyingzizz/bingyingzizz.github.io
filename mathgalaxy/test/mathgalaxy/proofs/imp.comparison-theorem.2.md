# 逐层提升映射并构造同伦
`imp.comparison-theorem` · 推出 · strong 边 · 根 `../`

`def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `def.homotopy` 同伦 → `thm.comparison-theorem` 比较定理

由 `def.projective-object`，$P_{0}$ 投射，故存在 $\varphi_{0} : P_{0} \to Q_{0}$ 使 $\varepsilon_{Q}\varphi_{0} = f\varepsilon_{P}$。
归纳步（增广处记 $\varphi_{-1}=f$）：设 $\varphi_{n} : P_{n} \to Q_{n}$ 已造好，且 $e_{n}\varphi_{n} = \varphi_{n-1}d_{n}$。

要造 $\varphi_{n+1}$，只需使 $e_{n+1}\varphi_{n+1} = \varphi_{n}d_{n+1}$。

令 $\theta := \varphi_{n}d_{n+1} : P_{n+1} \to Q_{n}$，算一下：
$$e_{n}\theta = e_{n}\varphi_{n}d_{n+1} = \varphi_{n-1}d_{n}d_{n+1} = 0,$$
所以 $\operatorname{im}\theta \subseteq \ker e_{n} = \operatorname{im} e_{n+1}$（靶消解正合；源端这里只用 $d_nd_{n+1}=0$）。把 $\theta$ 的陪域缩小到像，记其包含映射为 $\iota$。所需抬升给出下图：

> 续见 proofs/imp.comparison-theorem.3.md
