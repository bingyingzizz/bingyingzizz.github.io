# 用伴随矩阵公式检验连续性和光滑性
`imp.matrix-inverse-regularity` · 推出 · strong 边 · 根 `../`

`prop.det-invertible` 行列式非零与可逆性 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性

若 $n=0$，矩阵空间及可逆矩阵群都只有唯一的空矩阵，取逆是恒等映射。设 $n\ge1$。由 `prop.det-invertible`，可逆矩阵恰是行列式非零者。行列式是矩阵元的多项式，故非零条件确定开子集。由 `prop.adjugate-identity`，
$$A^{-1}=\frac{\operatorname{adj}(A)}{\det A}.$$
伴随矩阵各元亦为多项式。对实数，非零数的倒数在其定义域上光滑；对复数 $z=x+iy\ne0$，其倒数为 $(x-iy)/(x^2+y^2)$，作为实变量函数光滑。因此上述公式在可逆矩阵群上光滑，连续性及连续、光滑矩阵值函数的结论由复合得到。
