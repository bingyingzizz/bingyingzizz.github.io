# 实数的度量　`def.real-metric-space`　·　说明
根 `../`

绝对值非负，$|x-y|=0$ 当且仅当 $x=y$，交换两点不改变距离。对 $x-y=(x-z)+(z-y)$ 用 `thm.triangle` 即得距离的三角不等式。

开球 $B(x_0, \varepsilon)$ 就是开区间 $(x_0 - \varepsilon, x_0 + \varepsilon)$，故开区间组成通常拓扑的一组基，每个开集都是开区间的并。

完备性见 `thm.real-complete-metric`。由 `lem.archimedean`，有理数在实数中稠密。有理数集可数，见 `cor.integer-rational-countable`，因而实数空间可分。

通常距离下的连续性见 `def.metric-continuity` 与 `def.continuous`。
