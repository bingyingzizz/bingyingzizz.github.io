# dep.qr-gs · implication · draft translation

If the columns are dependent, there must be some $r_{kk}=0$; otherwise all diagonal entries of $R$ would be nonzero, so back substitution from the last row would show that $R$ is invertible. Also $Q^{\dagger}Q=I$, so $QRx=0$ would imply $Rx=0$, and then $x=0$, contradicting column dependence. In $Q$, negate column $k$, and in $R$, simultaneously negate row $k$; this leaves the product and the diagonal entries unchanged, giving another decomposition.

A zero remainder means that the current column already lies in the span of the selected directions.

[Chinese original](./dep.qr-gs.md)
