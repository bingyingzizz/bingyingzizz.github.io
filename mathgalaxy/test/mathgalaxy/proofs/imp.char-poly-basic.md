# 换基与置换展开
`imp.char-poly-basic` · 推出 · strong 边 · 根 `../`

`def.char-poly` 特征多项式 + `def.determinant` 行列式 + `def.trace` 迹 + `def.eigenvalue` 特征值与特征向量 + `thm.change-of-basis` 基变换与相似 + `prop.polynomial-ring-domain` 域上多项式环的整环性质与乘积次数 + `prop.fraction-field-universal` 分式域的构造与泛性质 + `thm.det-multiplicative` 行列式的乘性 + `prop.trace-basic` 迹的线性、循环性与相似不变性 + `prop.det-invertible` 行列式非零与可逆性 + `prop.matrix-invertibility` 方阵可逆的秩与核判据 → `prop.char-poly-basic` 特征多项式的系数与根

零维时迹为空和，行列式为空积，特征多项式为 $1$，没有特征值。以下设 $n>0$。由换基公式，换基后矩阵从 $A$ 变为 $P^{-1}AP$，迹和行列式不变。多项式环 $K[x]$ 是整环，可嵌入分式域 $K(x)$。由 $P^{-1}(xI-A)P=xI-P^{-1}AP$ 及这个域上的行列式乘法性，$\det(P^{-1}(xI-A)P)=\det(xI-A)$，故两多项式相等。按置换公式，先对矩阵各项求

> 续见 proofs/imp.char-poly-basic.2.md
