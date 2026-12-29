# Hausdorff 极大原理 $\iff$ Tukey 引理
`eq.hausdorff-tukey` · 等价 · strong 边 · 根 `../`

`thm.hausdorff` Hausdorff 极大原理 → `lem.tukey` Tukey 引理

1. **$\mathcal{C}_{0}$ 具有有限特征**：若 $X$ 不含于 $P$，则其中某个单点子集也不含于 $P$，两侧同假。按 `def.finchar` 检验其余情形，设 $X\subseteq P$。$X \cup C_{0}$ 是链 $\iff$ $X \cup C_{0}$ 中任两元素可比。$C_{0}$ 内部已可比，故这等价于：$X$ 中任两元素可比，且 $X$ 的每个元素与 $C_{0}$ 的每个元素可比。每一条只涉及 $X$ 的至多两个元素，所以它等价于 $X$ 的每个有限子集 $F$ 都使 $F \cup C_{0}$ 为链，即每个有限子集属于 $\mathcal{C}_{0}$。

2. $\mathcal{C}_{0}$ 非空（$\emptyset \cup C_{0} = C_{0}$ 是链）。由 `lem.tukey`，$\mathcal{C}_{0}$ 有极大元 $M$。

> 续见 proofs/eq.hausdorff-tukey.4.md
