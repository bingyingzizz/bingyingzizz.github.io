# 分开单点与开邻域的补集
`imp.normal-locally-closed` · 推出 · strong 边 · 根 `../`

`def.normal-space` 正规空间 + `def.neighborhood-basis` 邻域与邻域基 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.normal-locally-closed` 正规空间的邻域里有闭邻域

给定 $x$ 的邻域 $U$，按邻域的定义取开集 $V$ 使 $x\in V\subseteq U$。正规空间中单点闭，故 $\{x\}$ 与 $X\setminus V$ 是不交闭集。由正规性取不交开集 $W,O$ 分别包含它们。闭集 $X\setminus O$ 包含 $W$，因而也包含 $\overline W$，于是
$$x\in W\subseteq\overline W\subseteq X\setminus O\subseteq V\subseteq U.$$
故 $\overline W$ 是含于 $U$ 的闭邻域。
