# 有限子覆盖即局部有限开加细
`imp.compact-paracompact` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 → `def.paracompact` 仿紧空间

设 $X$ 紧，$\mathcal{U}$ 是 $X$ 的任一开覆盖。由紧性取**有限**子覆盖 $U_{1}, \ldots, U_{n}$，令 $\mathcal{V} := \{\, U_{1}, \ldots, U_{n} \,\}$。

检查仿紧的两条要求（`def.paracompact`）：

1. **加细**：$\mathcal{V} \subseteq \mathcal{U}$，故每个成员本身就属于原覆盖；
2. **局部有限**：对任意一点，取全空间为其邻域，它最多遇到 $n$ 个成员。

所以每个开覆盖都有局部有限的开加细，$X$ 仿紧。

反向不成立。无限离散空间的单点集族是每个开覆盖的局部有限开加细，但这个单点开覆盖没有有限子覆盖。
