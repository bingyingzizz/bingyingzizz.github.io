# 在给定生成集中取极大线性无关集
`imp.zorn-to-basis` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `prop.independence-finite-character` 线性无关集族具有有限特征 + `prop.vector-scalar-laws` 零标量、零向量与非零数乘 + `def.vs` 代数基 + `def.linear-independence` 线性无关 + `def.linear-span` 线性张成 → `thm.vsbasis` 基扩充定理

按包含关系排列所有满足 $S\subseteq A\subseteq G$ 的线性无关集 $A$。其中有 $S$，它也是空链的上界。

取一条非空链，其并 $U$ 仍夹在 $S$ 与 $G$ 之间。由 `prop.independence-finite-character`，$U$ 线性无关，故是所需的上界。

> 续见 proofs/imp.zorn-to-basis.2.md
