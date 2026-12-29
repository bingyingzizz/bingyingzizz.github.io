# 比较倒数第二项，再对较短的合成列归纳
`imp.jordan-holder` · 推出 · strong 边 · 根 `../`

`thm.subgroup-correspondence` 子群对应定理 + `thm.second-group-iso` 群的第二同构定理 + `thm.first-iso` 群的第一同构定理 + `def.composition-series` 合成列 + `def.simple-group` 单群 + `thm.induction` 归纳原理与递推定义 → `thm.jordan-holder` Jordan–Hölder 定理

对两条合成列中较短者的长度归纳，设 $r\le s$。若 $r=0$，群平凡，两条列都长零。否则记 $A=G_{r-1}$、$B=H_{s-1}$。由于顶端的商是单群，由子群对应定理，$A,B$ 都是 $G$ 的极大真正规子群。若 $A=B$，对这个公共子群应用归纳假设，再添上同一个商 $G/A$ 即可。

> 续见 proofs/imp.jordan-holder.2.md
