# 比较倒数第二项，再对较短的合成列归纳
`imp.jordan-holder` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `thm.second-group-iso` 群的第二同构定理 + `thm.first-iso` 群的第一同构定理 + `def.composition-series` 合成列 + `def.simple-group` 单群 + `thm.induction` 归纳原理与递推定义 → `thm.jordan-holder` Jordan–Hölder 定理

**分别归纳。** 把这条列接上 $A$，得到 $A$ 的另一条合成列。与原来长 $r-1$ 的截短列比较，归纳假设适用，故两者因子相同，$C$ 的列长为 $r-2$。再把同一条列接上 $B$，得到 $B$ 的一条长 $r-1$ 的合成列。它与原来长 $s-1$ 的截短列也可用归纳假设比较，故 $r=s$。两条原列的因子都由 $C$ 的那条列的因子以及 $G/A,G/B$ 组成，只是后两个因子交换了次序。

> 这里对较短合成列的长度归纳，直接比较两条合成列的因子，不需要一般的 Schreier 加细定理。
