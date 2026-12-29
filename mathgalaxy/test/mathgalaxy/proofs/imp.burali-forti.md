# 假设是集合，则它自身成为序数
`imp.burali-forti` · 推出 · strong 边 · 根 `../`

`def.ordinal` 序数 + `lem.ordinal-elements` 序数的元素与传递子集 + `thm.ordinal-trichotomy` 序数可比 → `thm.burali-forti` 序数全体不构成集合

若所有序数组成集合 $\mathrm{On}$，则由 `lem.ordinal-elements`，每个 $\alpha\in\mathrm{On}$ 的每个元素都是序数，故 $\alpha\subseteq\mathrm{On}$。于是 $\mathrm{On}$ 传递。由序数三歧性及其良序结论，隶属关系在这个集合上是严格良序。因此 $\mathrm{On}$ 本身是序数，故 $\mathrm{On}\in\mathrm{On}$，违反该严格序的非自反性。

> 分离公理模式只能从已有的集合中取出子集，不能直接给出由全部序数组成的集合。Russell 悖论也是这样避免的。
