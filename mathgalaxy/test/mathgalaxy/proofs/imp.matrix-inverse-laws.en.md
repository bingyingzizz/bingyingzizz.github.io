# imp.matrix-inverse-laws · implication · draft translation

thm.matrix-ring + def.invertible-matrix ⇒ prop.matrix-inverse-laws

Insert the original matrix between a left inverse and a right inverse

If $CA=I_n$ and $AD=I_n$, associativity of matrix multiplication gives $C=C(AD)=(CA)D=D$, proving uniqueness. For invertible $A,B$, we have $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I_n$, and multiplication in the reverse order also gives the identity matrix. Thus multiplication is closed. The identity matrix is its own inverse, and the inverse of $A^{-1}$ is $A$. Associativity is inherited from the matrix ring, so all group axioms hold.

[Chinese original](./imp.matrix-inverse-laws.md)
