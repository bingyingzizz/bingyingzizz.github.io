# imp.positive-ldl · implication · draft translation

prop.cholesky-positive + thm.lu-decomposition + thm.sylvester-criterion + def.triangular-matrix ⇒ prop.positive-ldl

Extracting the diagonal entries of the Cholesky factor

By Cholesky decomposition, write $A=CC^{\dagger}$. Take $E$ to be the positive diagonal matrix formed from the diagonal entries of $C$. Put $L=CE^{-1}$ and $D=E^2$, so that $A=LDL^{\dagger}$. By Sylvester's criterion, all leading principal minors are positive, hence the LU decomposition without row interchanges is unique. Since $DL^{\dagger}$ is upper triangular, every such decomposition gives the same pair of LU factors. The diagonal entries of the upper triangular factor are precisely those of $D$, so $D$ is unique as well.

[Chinese original](./imp.positive-ldl.md)
