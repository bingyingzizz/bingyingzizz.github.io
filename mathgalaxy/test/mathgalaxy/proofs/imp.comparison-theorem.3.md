# 逐层提升映射并构造同伦
`imp.comparison-theorem` · 推出 · strong 边 · 根 `../`

`def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `def.homotopy` 同伦 → `thm.comparison-theorem` 比较定理

$$\begin{array}{ccc}P_{n+1}&\xrightarrow{\theta}&\operatorname{im}e_{n+1}\\ {\scriptstyle\varphi_{n+1}}\downarrow&&\downarrow{\scriptstyle\iota}\\ Q_{n+1}&\xrightarrow{e_{n+1}}&Q_n\end{array}$$

沿满射 $Q_{n+1} \twoheadrightarrow \operatorname{im} e_{n+1}$ 用 $P_{n+1}$ 的投射性抬升 $\theta$，得 $\varphi_{n+1}$。

**（二）同伦唯一性：同样的抬升，目标换成「同伦方程」。** 按 `def.homotopy` 的公式把上标次数换成负的链指标，构造差 $\varphi-\psi$ 的同伦，要求各分量为模同态。记 $\Delta_{n} := \varphi_{n} - \psi_{n}$。同伦分量是向左下方的箭头（图示为 $n\ge1$；同伦方程是两条路径之和，而非普通交换方块）：

> 续见 proofs/imp.comparison-theorem.4.md
