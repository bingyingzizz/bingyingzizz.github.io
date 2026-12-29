# 记录化简到单位矩阵的每一步
`imp.elementary-factorization` · 推出 · strong 边 · 根 `../`

`thm.rref-unique` 行简化阶梯形的存在唯一性 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 + `prop.elementary-action` 初等矩阵如何作用在行与列上 + `prop.matrix-inverse-laws` 逆矩阵的唯一性与乘积求逆 → `prop.elementary-factorization` 可逆矩阵的初等分解与消元求逆

设 $K$ 为域，$A$ 为 $K$ 上的方阵。可逆时由方阵的秩与核判据知秩等于阶数。由行简化阶梯形定理，每列都是主元列，故化简结果是单位矩阵。把这些行变换写成左乘初等矩阵，得到 $E_s\cdots E_1A=I$。右乘 $A^{-1}$ 可知 $E_s\cdots E_1=A^{-1}$，所以增广矩阵的右块变为逆矩阵。由乘积求逆，$A=E_1^{-1}\cdots E_s^{-1}$，各逆仍是初等矩阵。反向由初等矩阵可逆及可逆矩阵的乘法封闭性即得。
