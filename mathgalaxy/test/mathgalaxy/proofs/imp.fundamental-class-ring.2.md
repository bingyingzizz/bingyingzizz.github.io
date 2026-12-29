# 逐个减去成员，再把并写成不交并
`imp.fundamental-class-ring` · 推出 · strong 边 · 根 `../`

`def.fundamental-class` 基本类 + `def.set-ring` 集合环与集合代数 → `prop.fundamental-class-ring` 基本类生成的集合环

**对差与并封闭。** 设 $A=\bigsqcup_{i=1}^{m}A_i$、$B=\bigsqcup_{j=1}^{n}B_j$，其中 $A_i,B_j\in\mathfrak{E}$。在 $A\setminus B=\bigsqcup_i\bigl(A_i\setminus(B_1\cup\cdots\cup B_n)\bigr)$ 中，各项属于 $\mathfrak{A}$ 且两两不交，拼接它们的分解得 $A\setminus B\in\mathfrak{A}$。又 $A\cup B=B\sqcup(A\setminus B)$，再拼接一次得 $A\cup B\in\mathfrak A$。故 $\mathfrak{A}$ 是集合环。

**最小性。** 设 $\mathfrak{E}$ 非空，$\mathfrak R$ 是包含 $\mathfrak{E}$ 的集合环。取 $E\in\mathfrak E$，有 $\emptyset=E\setminus E\in\mathfrak R$。由二元并归纳，$\mathfrak R$ 含 $\mathfrak E$ 中成员的一切有限并。因此 $\mathfrak A\subseteq\mathfrak R$。
