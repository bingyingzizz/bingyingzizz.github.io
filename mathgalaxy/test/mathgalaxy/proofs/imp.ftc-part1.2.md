# 区间可加 + 基本估计 $\implies$ 变上限积分的导数
`imp.ftc-part1` · 推出 · strong 边 · 根 `../`

`prop.integral-linear` 积分的线性与区间可加 + `prop.integral-order` 积分的保序与估计 + `def.continuous` 连续（ε-δ 判据） → `thm.ftc-riemann-part1` 变上限积分的导数

（这里用区间可加性与线性性把 $\int_{x_0}^{x_0+h} f(x_0) = h f(x_0)$ 提出来。）右端的绝对值 $\le \frac{1}{h} \cdot \varepsilon \cdot h = \varepsilon$，由基本估计。

$h < 0$ 时同法（注意商里 $h$ 为负、积分上下限颠倒，两次符号相消）。

故 $F'(x_0) = f(x_0)$。

∎

> 在已有可积性的前提下，(b) 只要求 $f$ 在所求导的那一点连续。差商的估计只涉及该点附近的积分。
