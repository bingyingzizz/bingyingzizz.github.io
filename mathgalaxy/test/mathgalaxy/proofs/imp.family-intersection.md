# 在一个成员内分离公共元素
`imp.family-intersection` · 推出 · strong 边 · 根 `../`

`ax.sep` 分离公理模式 + `ax.ext` 外延公理 + `def.union-inter` 并集与交集 + `def.subset` 子集 → `prop.family-intersection` 非空族的交集存在

**存在。** 因 $\mathcal A$ 非空，可取 $A_0\in\mathcal A$。分离公理模式给出集合 $C=\{x\in A_0:\forall A\in\mathcal A,\ x\in A\}$。属于每个成员的元素已在 $A_0$ 中，故对每个 $x$ 都有
$$x\in C\iff\forall A\in\mathcal A,\ x\in A.$$
这正是交集的成员条件。

**唯一。** 满足同一成员条件的两个集合有相同的元素，由外延公理相等。特别地，所得交集与最初取哪个成员 $A_0$ 无关。

**最大公共子集。** 由成员条件，$C$ 是每个 $A\in\mathcal A$ 的子集。若集合 $D$ 也是每个成员的子集，则每个 $x\in D$ 都属于每个成员，所以 $D\subseteq C$。

对两个集合 $A,B$，直接用分离公理模式取 $\{x\in A:x\in B\}$，它满足 $A\cap B$ 的成员条件。
