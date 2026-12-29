# 限制到对角矩阵并利用对称多项式基本定理
`imp.matrix-conjugation-invariants` · 推出 · strong 边 · 根 `../`

`def.invariant-polynomial` 不变多项式 + `def.char-poly` 特征多项式 + `thm.schur-triangularization` Schur 三角化 + `thm.diagonalizable` 可对角化判据 → `prop.matrix-conjugation-invariants` 共轭不变多项式的生成元

在复数域上有互异特征值的矩阵稠密。由 Schur 三角化，将任一矩阵酉相似变换为上三角矩阵，稍作扰动使对角元两两不同，再变换回去即可。所得矩阵有 $k$ 个互异的特征值，故可对角化。多项式连续，所以等式处处成立。对实系数 $P$，先将不变性等式乘上足够高次的 $\det(g)$ 以清除分母。所得多项式恒等式在实开集上成立，因而所有系数为零，故复化后仍有不变性。由对角限制得到的 $Q$ 可取实系数，再将复数域的等式限制回实矩阵即可。
