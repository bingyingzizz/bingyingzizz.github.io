# 完备性（确界原理）$\implies \mathbb{R}$ 不可数（闭区间套 + 对角线）
`imp.real-uncountable` · 推出 · strong 边 · 根 `../`

`thm.real-ordered-field` ℝ 是完备有序域 + `thm.schroder-bernstein` Schröder–Bernstein 定理 + `thm.cantor` Cantor 定理 + `lem.archimedean` Archimedes 性质 + `thm.monotone-convergence` 单调有界定理 → `thm.real-uncountable` ℝ 不可数

**① 三等分法造出一串闭区间。** 取 $I_0 := [0, 1]$。对 $n\ge1$，设已取好长度为 $3^{-(n-1)}$ 的 $I_{n-1} = [a_{n-1}, b_{n-1}]$，把它分成三个等长闭区间 $T_1 = [a_{n-1}, a_{n-1}+h]$、$T_2 = [a_{n-1}+h, a_{n-1}+2h]$、$T_3 = [a_{n-1}+2h, b_{n-1}]$（$h = (b_{n-1}-a_{n-1})/3$）。一个点至多落在其中两段里（相邻两段只共享端点），所以 $x_n$ 不属于某个 $T_j$；取 $I_n := T_j$，$j$ 是使 $x_n \notin T_j$ 的最小下标。于是 $x_n \notin I_n$，且 $I_0 \supseteq I_1 \supseteq I_2 \supseteq \cdots$，长度 $b_n - a_n = 3^{-n} \to 0$。

> 续见 proofs/imp.real-uncountable.3.md
