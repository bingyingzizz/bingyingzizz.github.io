# imp.semidefinite-minors · implication · draft translation

Conversely take any leading block of order $k$, $B$, and $t>0$. Expand $\det(B+tI)$ by multilinearity in the columns. For columns indexed by $J$ take the columns of $B$, and for the remaining columns take those of $tI$. Successive Laplace expansion along these coordinate columns deletes the row and column with the same index each time, with positive sign, giving $t^{k-|J|}\det B[J,J]$. The terms for nonempty $J$ are nonnegative, and the empty set gives $t^k>0$. Thus all leading principal minors of $A+tI$ are positive, and Sylvester's criterion gives positive definiteness. For each $x\ne0$ let $t\downarrow0$; from $x^{\dagger}Ax+t\|x\|^2>0$ obtain $x^{\dagger}Ax\ge0$.

[Chinese original](./imp.semidefinite-minors.md)
