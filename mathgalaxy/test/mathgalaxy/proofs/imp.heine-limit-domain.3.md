# 由定义直接推出，反向取逐次靠近的反例列
`imp.heine-limit-domain` · 推出 · strong 边 · 根 `../`

`def.sequence-limit` 数列极限 + `def.function-limit` 函数极限 + `lem.archimedean` Archimedes 性质 + `def.countable-choice` 可数选择公理 + `def.metric-continuity` 度量空间的连续 → `thm.heine-function-limit` 函数极限的 Heine 判据

- (1) 与 (2) 等价：$f$ 在 $x_0$ 连续，指对每个 $\varepsilon>0$ 有 $\delta>0$，使 $x\in D$ 且 $|x-x_0|<\delta$ 时 $|f(x)-f(x_0)|<\varepsilon$。$x=x_0$ 时函数值之差为零，删去这一点不改变条件，得到的正是函数极限等于 $f(x_0)$ 的条件。
- (1) 推出 (3)：设 $(x_n)$ 取值于 $D$ 且趋于 $x_0$。给定 $\varepsilon>0$ 并取连续性条件中的 $\delta$，充分靠后的各项满足 $|x_n-x_0|<\delta$，故 $|f(x_n)-f(x_0)|<\varepsilon$。这里允许 $x_n=x_0$。
- (3) 推出 (2)：(3) 特别适用于取值于 $D\setminus\{x_0\}$ 的数列。在已证的判据中取 $L=f(x_0)$，即得 (2)。
