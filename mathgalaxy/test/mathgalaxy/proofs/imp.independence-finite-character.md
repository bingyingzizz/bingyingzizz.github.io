# 把线性关系限制到有限支撑上检验
`imp.independence-finite-character` · 推出 · strong 边 · 根 `../`

`prop.finite-character-union` 有限特征族对取子集与链并封闭 + `def.linear-independence` 线性无关 → `prop.independence-finite-character` 线性无关集族具有有限特征

线性无关集的子集仍线性无关，因为其线性关系也是原集合的线性关系。反之，若 $A$ 的所有有限子集都在 $\mathcal I(G)$ 中，先考察单点子集可知 $A\subseteq G$。任一线性关系只涉及有限多个向量，其系数因该有限子集线性无关而全为零。故 $A\in\mathcal I(G)$。空集线性无关，故此族非空，由 `prop.finite-character-union` 得链并封闭。

> **结论。**

设 $G$ 为向量空间 $V$ 的任意子集。记 $\mathcal I(G)$ 为 $G$ 的所有线性无关子集组成的集合族。则 $\mathcal I(G)$ 具有有限特征，且对任意包含链取并封闭。
