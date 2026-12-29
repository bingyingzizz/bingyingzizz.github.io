# imp.least-squares-general · implication · draft translation

By the definition of orthogonal projection, this is equivalent to orthogonality of $b-Ax$ to $U$. Write $a_1,\ldots,a_n$ for the columns of $A$. For the standard inner product (linear in the first argument), $(A^{\dagger}(b-Ax))_j=\langle b-Ax,a_j\rangle$; thus the residual is orthogonal to every column if and only if $A^{\dagger}Ax=A^{\dagger}b$. This conclusion does not require the columns to be independent.

The full set of minimizers is the solution set of the known consistent linear system $Ax=p$; by `thm.linear-system-solutions`, it equals $x_0+\ker A$. This set consists of one point if and only if $\ker A=0$, namely when the columns are linearly independent and the rank equals $n$.

[Chinese original](./imp.least-squares-general.md)
