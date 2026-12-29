# 逐层提升映射并构造同伦
`imp.comparison-theorem` · 推出 · strong 边 · 根 `../`

`def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `def.homotopy` 同伦 → `thm.comparison-theorem` 比较定理

$$e_{n}\Delta_{n}^{\circ} = e_{n}\Delta_{n} - \bigl(\Delta_{n-1} - s_{n-2}d_{n-1}\bigr)d_{n} = \bigl(e_{n}\varphi_{n} - \varphi_{n-1}d_{n}\bigr) - \bigl(e_{n}\psi_{n} - \psi_{n-1}d_{n}\bigr) = 0,$$
于是 $\operatorname{im}\Delta_{n}^{\circ} \subseteq \operatorname{im} e_{n+1}$，再抬升一次得 $s_{n}$。这里约定 $s_{-1}=0$，故归纳式在第一步也有意义。逐层下去就得到整族同伦。∎
