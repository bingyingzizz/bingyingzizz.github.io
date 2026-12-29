# 在奇异向量基下逐坐标极小化
`imp.pseudoinverse-minimal-solution` · 推出 · strong 边 · 根 `../`

`prop.pseudoinverse-svd` 伪逆的存在唯一性 + `thm.svd` 奇异值分解 + `prop.unitary-matrix-criteria` 酉矩阵与正交矩阵的判据 + `def.induced-norm` 诱导范数与距离 → `prop.pseudoinverse-minimal-solution` 最小范数的最小二乘解

设 $A$ 为 $m$ 行 $n$ 列矩阵，取 `thm.svd` 中的分解 $A=U\Sigma V^{\dagger}$。令 $y=V^{\dagger}x,c=U^{\dagger}b$，由酉矩阵保持范数得 $\|Ax-b\|_2^2=\|\Sigma y-c\|_2^2$。设秩为 $r$。展开得
$$\|\Sigma y-c\|_2^2=\sum_{i=1}^r|\sigma_i y_i-c_i|^2+\sum_{i=r+1}^{m}|c_i|^2.$$
后一项与 $y$ 无关，前一项中每个正奇异值对应的平方项可以同时取零，即 $y_i=c_i/\sigma_i$。其余未知坐标任取都不改变残差，但要使 $\|x\|_2=\|y\|_2$ 最小，这些坐标必须全取零。因此 $x=V\Sigma^+U^{\dagger}b=A^+b$，最后一步用 `prop.pseudoinverse-svd`。
