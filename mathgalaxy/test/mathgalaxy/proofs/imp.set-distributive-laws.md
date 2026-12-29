# 按一点是否属于 B 比较两边的元素
`imp.set-distributive-laws` · 推出 · strong 边 · 根 `../`

`def.union-inter` 并集与交集 + `ax.ext` 外延公理 → `prop.set-distributive-laws` 并与交的分配律

**交对并。** 点 $x$ 属于左边，当且仅当 $x\in B$ 且存在 $i\in I$ 使 $x\in A_i$。条件 $x\in B$ 与 $i$ 无关，所以这等价于存在 $i\in I$ 使 $x\in B$ 且 $x\in A_i$，即 $x$ 属于右边。当 $I=\emptyset$ 时两边都是空集。

**并对交。** 设 $I\ne\emptyset$。若 $x\in B$，则 $x$ 属于左边，也属于每个 $B\cup A_i$，因而属于右边。若 $x\notin B$，则对每个 $i$，$x\in B\cup A_i$ 当且仅当 $x\in A_i$。所以 $x$ 属于右边，当且仅当 $x$ 属于每个 $A_i$，也就是当且仅当 $x$ 属于左边。

两边的元素相同，由外延公理得到两个等式。

**空指标集。** 在全集 $X$ 内按约定，空族的交为 $X$。此时第二式左边是 $B\cup X=X$，右边也是空族的交 $X$。∎
