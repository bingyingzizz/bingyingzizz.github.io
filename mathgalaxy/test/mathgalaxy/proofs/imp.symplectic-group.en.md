# imp.symplectic-group · implication · draft translation

prop.form-coordinates + def.symplectic-matrix + cor.linear-full-rank ⇒ prop.symplectic-group

Checking the pairings of columns and then checking the kernel

Denote the transpose of $A$ by $A^{\mathsf T}$. By the coordinate formula for bilinear forms, $\omega(Ax,Ay)=x^{\mathsf T}A^{\mathsf T}J_0Ay$. Let $x,y$ range over the standard basis vectors. Preservation of pairing requires precisely that the table of pairings of the columns is $J_0$. From the standard matrix identity $J_0^2=-I_{2n}$, the standard symplectic form is nondegenerate. If $Ax=0$, then $\omega(x,y)=0$ for every $y$, so nondegeneracy gives $x=0$. The rank and injectivity/surjectivity criteria show that $A$ is invertible, so the columns do indeed form a basis.

> continued in proofs/imp.symplectic-group.en.2.md
