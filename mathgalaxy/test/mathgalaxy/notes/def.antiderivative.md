# 原函数　`def.antiderivative`　·　说明
根 `../`

区间上的原函数相差常数，见 `prop.antiderivative-constant`。若 $f$ 连续，固定 $a\in I$ 后取 $F(x)=\int_a^x f(t)\,dt$。内部点用 `thm.ftc-riemann-part1`，端点处的单侧差商是邻近小区间上的平均值，由连续性也趋于端点函数值。

在 $[-1,1]$ 上，符号函数只在零点跳跃，分段为常数，故 Riemann 可积。若它有原函数 $F$，由 `thm.mvt`，对每个 $h\ne0$，连接 $0$ 与 $h$ 的割线斜率恰为 $\operatorname{sgn}(h)$。这两个单侧极限不同，故 $F'(0)$ 不存在。
