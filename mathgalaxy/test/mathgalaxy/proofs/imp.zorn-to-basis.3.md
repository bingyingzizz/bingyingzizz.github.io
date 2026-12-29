# 在给定生成集中取极大线性无关集
`imp.zorn-to-basis` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.independence-finite-character` 线性无关集族具有有限特征 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 + `def.vs` 代数基 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 → `thm.vsbasis` 基扩充定理

中向量的线性组合。$V$ 的每个向量又是 $G$ 中有限多个向量的线性组合，逐个代入并合并系数，便写成 $B$ 中向量的线性组合。所以 $B$ 生成 $V$，它是所求的基。

> **结论。**

设 $V$ 是向量空间，$S\subseteq G\subseteq V$，其中 $S$ 线性无关，$G$ 生成 $V$。则存在 $V$ 的基 $B$ 满足 $S\subseteq B\subseteq G$。

同样的方法能证明每个非零含幺交换环都有极大理想，每个偏序集都有极大反链。
