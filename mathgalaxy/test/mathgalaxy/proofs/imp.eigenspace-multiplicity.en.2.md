# imp.eigenspace-multiplicity · implication · draft translation

Let $d=\dim E_\lambda$. Eigenvectors are nonzero, so $d\ge1$. By the basis extension theorem, extend a basis of the eigenspace $E_\lambda$ to a basis of the whole space. In the matrix $A$ of the operator, the first $d$ columns are $\lambda e_i$, respectively. Therefore in $xI-A$, the first $d$ columns are $(x-\lambda)e_i$, respectively. Apply Laplace expansion along the current first column $d$ times, extracting a factor $x-\lambda$ at each step, leaving the determinant of the lower-right block. If no rows or columns remain, use the empty determinant one. Thus $(x-\lambda)^d$ divides the characteristic polynomial.

[Chinese original](./imp.eigenspace-multiplicity.md)
