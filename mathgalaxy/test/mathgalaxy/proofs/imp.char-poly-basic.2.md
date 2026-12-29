# 换基与置换展开
`imp.char-poly-basic` · 推出 · strong 边 · 根 `../`

`def.char-poly` 特征多项式 + `def.determinant` 行列式 + `def.trace` 迹 + `def.eigenvalue` 特征值与特征向量 + `thm.change-of-basis` 基变换与相似 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.det-multiplicative` 行列式的乘性 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `prop.det-invertible` 行列式非零与可逆性 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.char-poly-basic` 特征多项式的系数与根

值再取行列式与先取行列式再求值相同。代入零得常数项 $\det(-A)=(-1)^n\det A$。非恒等置换至少移动两个指标，故只有 $\prod_i(x-A_{ii})$ 贡献最高与次高次项，给出所求系数。最后，由行列式非零判据与方阵的秩与核判据，$\chi_T(\lambda)=0$ 当且仅当 $\lambda I-A$ 不可逆，即它有非零核向量，也就是 $T$ 有特征值 $\lambda$。
