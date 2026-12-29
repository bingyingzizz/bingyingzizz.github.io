# 先在像上定义等距映射，再决定核上的取值
`imp.polar-decomposition` · 推出 · strong 边 · 根 `../`

`prop.positive-square-root` 半正定平方根的存在与唯一性 + `prop.orthogonal-splitting` 有限维子空间的正交分解 + `thm.vsbasis` 基扩充定理 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `thm.polar-decomposition` 极分解

若 $m=n$，在 $(\ker A)^\perp$ 取标准正交基，其像构成 $\operatorname{im}A$ 的标准正交基。由基扩充定理分别补成全空间的基，再用 Gram–Schmidt 正交化，原有标准正交组不变，匹配新增基向量，得到酉矩阵 $U$（实情形为正交矩阵）。于是 $UP=A$，且 $UPU^{\dagger}$ 半正定、平方为 $AA^{\dagger}$，故 $QU=A$。任意分解 $A=UB$ 若 $B$ 半正定，则 $B^2=A^{\dagger}A$，故 $B=P$。同理左因子必为 $Q$。由于 $A$ 和 $P$ 的核相同，由方阵可逆的核判据知，$A$ 可逆当且仅当 $P$ 可逆。此时 $U=AP^{-1}$ 唯一。否则补入的基至少有一个向量，

> 续见 proofs/imp.polar-decomposition.4.md
