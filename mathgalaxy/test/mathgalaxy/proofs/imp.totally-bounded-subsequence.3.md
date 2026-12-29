# 从有限网抽取子列，反向构造分离序列
`imp.totally-bounded-subsequence` · 推出 · strong 边 · 根 `../`

`def.complete` 完备 + `def.totally-bounded` 全有界 + `ax.choice` 选择公理 → `prop.totally-bounded-subsequence` 全有界的 Cauchy 子列判据

这里 $A_0=X$，而每个 $A_n$ 都非空，否则已有有限球覆盖。若 $i<j$，则 $x_j\in A_{j-1}$，故 $d(x_i,x_j)\ge\varepsilon$。任意子列的每一段尾部也有这个分离界，因而没有 Cauchy 子列。

**选择用在哪里？** 上面的选择函数足以完成递归。实际上只需 `def.dependent-choice`。把所有有限的、两两距离至少为 $\varepsilon$ 的点列作为状态，允许一步追加一个仍满足分离条件的点。每个状态都有后继，从空列出发的一条无限后继链就给出所需序列。第 $n$ 步的候选集依赖前面的取值，不能直接把这些候选集当作预先给定的可数族。
