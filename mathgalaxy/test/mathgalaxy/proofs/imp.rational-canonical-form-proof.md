# 在循环直和项上选余式基，再比较换基前后的不变因子
`imp.rational-canonical-form-proof` · 推出 · strong 边 · 根 `../`

`prop.operator-presentation` 算子模的表示矩阵与不变因子 + `prop.companion-cyclic` 友矩阵的循环向量与两个多项式 + `thm.change-of-basis` 基变换与相似 + `thm.smith-normal-form` Smith 标准形 → `thm.rational-canonical-form` 有理标准形

由算子模的表示定理，$V_A$ 分解为各 $K[x]/(d_i)$ 的直和。由友矩阵的循环基描述，在每个直和项上选余式基，乘 $x$ 的矩阵为 $C_{d_i}$。把这些基拼合并沿模同构送到 $V_A$，得到 $A$ 的一组新坐标。由换基定理得到所述相似关系。

若 $B=P^{-1}AP$，则 $xI-B=P^{-1}(xI-A)P$。两侧乘子也是多项式环上的可逆矩阵，由 Smith 标准形的唯一性，首一不变因子相同。反过来相同的因子给出同一分块矩阵，故两矩阵相似。
