# 配对公理 + 并集公理 $\implies$ 二元并存在
`imp.binunion` · 推出 · strong 边 · 根 `../`

`ax.pair` 配对公理 + `ax.union` 并集公理 + `ax.ext` 外延公理 → `thm.binunion` 二元并存在

任给 $a$、$b$。

1. 由 `ax.pair`，$\{a,b\}$ 是集合。
2. 由 `ax.union`，$\bigcup \{ a, b \}$ 是集合，且

$$x \in \bigcup\{ a, b \} \iff \exists Y ( Y \in \{ a, b \} \wedge  x \in Y ) \iff ( x \in a \vee  x \in b )$$

取 $A = \bigcup \{ a, b \}$ 即为所求。满足同一元素判据的两个集合有相同的元素，由外延公理相等，故 $A$ 唯一。

若 $x\in a$ 或 $x\in b$，则 $x\in A$，所以 $a,b$ 都是 $A$ 的子集。设 $D$ 也以 $a,b$ 为子集。每个 $x\in A$ 属于 $a$ 或 $b$，因而属于 $D$，所以 $A\subseteq D$。∎
