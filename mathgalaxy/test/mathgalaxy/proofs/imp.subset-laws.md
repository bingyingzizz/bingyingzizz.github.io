# 将包含关系展开为元素归属的蕴含
`imp.subset-laws` · 推出 · strong 边 · 根 `../`

`ax.ext` 外延公理 + `def.subset` 子集 + `def.empty` 空集 ∅ → `prop.subset-laws` 包含关系与两边互包判据

对任意 $x$，$x\in A$ 蕴含自身，故 $A\subseteq A$。若 $A\subseteq B\subseteq C$，则 $x\in A$ 依次推出 $x\in B$ 和 $x\in C$。两边互包给出 $x\in A\iff x\in B$，由外延公理两集相等，反向由自反性即得。

空集没有元素，故对任意集合 $A$，条件 $x\in\emptyset\to x\in A$ 恒真，即 $\emptyset\subseteq A$。

设 $A\subseteq B$。由刚证的判据，$A\ne B$ 等价于 $B\not\subseteq A$，即存在 $x\in B$ 使 $x\notin A$。这就是真子集的判据。
