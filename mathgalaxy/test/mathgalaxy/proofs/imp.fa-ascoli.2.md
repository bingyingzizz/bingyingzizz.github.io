# 有限开覆盖与取值模式刻画一致全有界性
`imp.fa-ascoli` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.equicontinuous` 等度连续 + `def.totally-bounded` 全有界 + `prop.ck-uniform-metric` 连续映射空间的一致度量 → `thm.arzela-ascoli-general` 广义 Arzelà–Ascoli

反之，设函数族等度连续且逐点全有界。对每个 $x$ 取开邻域 $U_x$，使所有 $f\in\mathcal H$ 在 $y\in U_x$ 时满足 $d(f(y),f(x))<\varepsilon/5$。取有限子覆盖 $U_{x_1},\ldots,U_{x_m}$。对每个 $i$ 取 $\mathcal H(x_i)$ 的有限 $\varepsilon/5$ 网，依次记录每个 $f(x_i)$ 可用的第一个网点。记录只有有限种，从每个非空类别取一个代表函数 $g$。

同类中 $d(f(x_i),g(x_i))<2\varepsilon/5$。对 $y\in U_{x_i}$，经 $f(x_i)$ 和 $g(x_i)$ 作三角估计，得 $d(f(y),g(y))<4\varepsilon/5$。故 $\Delta(f,g)\le4\varepsilon/5<\varepsilon$，代表函数构成有限网。

> 每个代表都从原函数族中选取，不需要在定义域上引入距离，也不需要把有限个函数值延拓为连续函数。
