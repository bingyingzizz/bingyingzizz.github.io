# 纤维基数局部常值，再用底空间连通
`imp.covering-sheets` · 推出 · strong 边 · 根 `../`

`def.covering-space` 覆叠空间 + `def.connected` 连通与连通分量 → `prop.covering-sheets` 覆叠层数的良定义

若 $B=\emptyset$，关于任意两纤维的断言真空成立。下设 $B$ 非空。

设 $U\subseteq B$ 是均匀覆叠的开集，$p^{-1}(U)$ 是两两不交的开集 $V_j$（$j\in J$）之并，每个 $p|_{V_j}:V_j\to U$ 是同胚。对 $c\in U$，每个 $V_j$ 恰含纤维 $p^{-1}(c)$ 的一点，且纤维的每点恰属于一个 $V_j$。所以 $p^{-1}(c)$ 与 $J$ 之间有双射，$U$ 上各纤维两两等势。

固定 $b\in B$。令 $B_0$ 为所有满足 $p^{-1}(c)$ 与 $p^{-1}(b)$ 等势的点 $c\in B$ 的集合。每个 $c\in B$ 都有均匀覆叠的开邻域 $U$。由上段，$c\in B_0$ 时 $U\subseteq B_0$，$c\notin B_0$ 时 $U\subseteq B\setminus B_0$。故 $B_0$ 与它的补集都开。$B_0$ 含 $b$，非空。若补集也非空，两者就给出 $B$ 的一个分离，与 $B$ 连通矛盾。因此 $B_0=B$。
