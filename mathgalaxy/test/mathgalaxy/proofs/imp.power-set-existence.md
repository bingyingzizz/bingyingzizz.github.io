# 幂集公理保证存在，外延公理确定唯一性
`imp.power-set-existence` · 推出 · strong 边 · 根 `../`

`ax.power` 幂集公理 + `ax.ext` 外延公理 + `thm.empty` 空集存在 + `prop.subset-laws` 包含关系与两边互包判据 → `prop.power-set-existence` 幂集的存在与唯一性

由幂集公理，存在集合 $P$，使对每个 $A$ 都有 $A\in P\iff A\subseteq X$。若 $Q$ 也满足该条件，则对每个 $A$ 都有 $A\in P\iff A\subseteq X\iff A\in Q$，由外延公理得 $P=Q$。

$\emptyset$ 是集合，见 `thm.empty`。由 `prop.subset-laws`，$\emptyset\subseteq X$ 且 $X\subseteq X$，故 $\emptyset\in P$ 且 $X\in P$。

设 $X=\emptyset$。若 $A\subseteq\emptyset$，则由 $\emptyset\subseteq A$ 和两边互包的判据得 $A=\emptyset$。因此 $P=\{\emptyset\}$。
