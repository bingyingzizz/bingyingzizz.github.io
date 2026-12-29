# imp.rank-row-col · implication · draft translation

def.column-space + prop.dual-map-transpose + prop.dual-rank + def.row-space ⇒ thm.rank-row-col

Transposition turns the dimension of the row space into the rank of the dual map

Let $T:K^n\to K^m$ with $T(x)=Ax$. The columns are the images of the standard basis vectors and span $\operatorname{im}T$, so the column rank is $\operatorname{rank}T$. The row rank equals the column rank of $A^{\mathsf T}$. By the matrix formula for the dual map, $A^{\mathsf T}$ is the matrix of $T^{\ast}$ in dual bases, so the row rank is $\operatorname{rank}T^{\ast}$. The rank formula for the dual map gives equality of the two ranks.

> continued in proofs/imp.rank-row-col.en.2.md
