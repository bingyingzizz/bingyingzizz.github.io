# 在给定生成集中取极大线性无关集
`imp.zorn-to-basis` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.independence-finite-character` 线性无关集族具有有限特征 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 + `def.vs` 代数基 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 → `thm.vsbasis` 基扩充定理

由 `lem.zorn` 取极大元 $B$。若 $g\in G$ 不在 $B$ 的张成空间中，则 $B\cup\{g\}$ 的每个线性关系中，$g$ 的系数必为零，否则由 `prop.vector-scalar-laws` 可乘该系数的逆，把 $g$ 写成 $B$ 中向量的线性组合。其余系数也由 $B$ 的线性无关性全为零。于是 $B\cup\{g\}$ 线性无关且仍包含于 $G$，与极大性矛盾。故 $G$ 中每个向量都是 $B$ 

> 续见 proofs/imp.zorn-to-basis.3.md
