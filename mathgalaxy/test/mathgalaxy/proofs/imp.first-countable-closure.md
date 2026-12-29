# 从递减局部基逐项选点
`imp.first-countable-closure` · 推出 · strong 边 · 根 `../`

`def.first-countable` 第一可数空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 + `def.countable-choice` 可数选择公理 → `prop.first-countable-closure` 第一可数空间的闭包判据

若 $x\in\overline A$，取其可数局部基 $B_n$。每个 $U_n=B_1\cap\cdots\cap B_n$ 是邻域，故可用可数选择取 $x_n\in A\cap U_n$。任一邻域含某个 $B_m$，于是含所有 $n\ge m$ 的 $x_n$。反之，若 $A$ 中有序列收敛到 $x$，则每个邻域与 $A$ 相交，故 $x\in\overline A$。
