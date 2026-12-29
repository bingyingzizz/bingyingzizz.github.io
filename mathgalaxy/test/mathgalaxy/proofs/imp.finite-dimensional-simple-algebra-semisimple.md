# 用极小左理想之和
`imp.finite-dimensional-simple-algebra-semisimple` · 推出 · strong 边 · 根 `../`

`def.simple-algebra` 单代数 + `def.simple-module` 单模 + `def.semisimple-module` 半单模 → `lem.finite-dimensional-simple-algebra-semisimple` 有限维单代数是半单的

有限维性给出一个维数最小的非零左理想，它是单左模。令 $S$ 为全部极小左理想之和，$S\ne0$。

对极小左理想 $I$ 与 $a\in A$，右乘 $a$ 是左 $A$-模同态 $I\to A$，其核只能是 $I$ 或 $0$。故像 $Ia$ 或为零，或同构于 $I$ 而仍为极小左理想，两种情形都有 $Ia\subseteq S$。所以 $S$ 是双边理想，单性给出 $S=A$。

由维数有限，取一组和为直和的极小左理想，使其和 $T$ 维数最大。若某极小左理想 $J$ 不含于 $T$，单性给出 $J\cap T=0$，于是和可继续直和扩大，矛盾。

故 $T$ 含全部极小左理想，即 $T=S=A$。这就是有限直和分解。 ∎
