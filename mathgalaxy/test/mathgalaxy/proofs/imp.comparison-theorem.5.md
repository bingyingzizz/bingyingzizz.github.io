# 逐层提升映射并构造同伦
`imp.comparison-theorem` · 推出 · strong 边 · 根 `../`

`def.resolution` 消解 + `def.projective-object` 投射 / 内射对象 + `def.homotopy` 同伦 → `thm.comparison-theorem` 比较定理

$n = 0$：$\varepsilon_{Q}\Delta_{0} = f\varepsilon_{P} - f\varepsilon_{P} = 0$，故 $\operatorname{im}\Delta_{0} \subseteq \ker\varepsilon_{Q} = \operatorname{im} e_{1}$，沿 $Q_{1} \twoheadrightarrow \operatorname{im} e_{1}$ 抬升得 $s_{0}$，即 $e_{1}s_{0} = \Delta_{0}$。
归纳步：设 $s_{0}, \ldots, s_{n-1}$ 已使 $\Delta_{k} = e_{k+1}s_{k} + s_{k-1}d_{k}$（$k < n$）。令 $\Delta_{n}^{\circ} := \Delta_{n} - s_{n-1}d_{n}$，则


> 续见 proofs/imp.comparison-theorem.6.md
