# 取近似最近点并归一化
`imp.almost-orthogonal` · 推出 · strong 边 · 根 `../`

`def.normed-space` 赋范空间 + `def.norm` 范数 + `def.closed-set` 闭集与闭包 + `def.subspace` 子空间 + `thm.real-ordered-field` ℝ 是完备有序域 + `prop.real-sup-approximation` 实数上确界的逼近判据 + `def.sup-inf` 确界 → `lem.almost-orthogonal` 几乎正交引理

取 $x \notin F$，$F$ 含零，距离集合非空且以零为下界，故由确界原理有下确界。因 $F$ 闭，$x$ 的某个正半径开球与 $F$ 不交，故 $d := d(x, F) > 0$。因 $d/(1-\varepsilon)>d$，由下确界定义可取 $y' \in F$ 使 $\|x - y'\| \le d/(1 - \varepsilon)$，令 $e = (x - y')/\|x - y'\|$。

对任意 $y \in F$，$y' + \|x - y'\|\,y \in F$，于是



$$\|e - y\| = \frac{\|x - y' - \|x - y'\| y\|}{\|x - y'\|} \ge \frac{d}{\|x - y'\|} \ge 1 - \varepsilon .$$
