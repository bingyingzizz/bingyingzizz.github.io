# imp.cayley-hamilton · implication · draft translation

Each minor obtained by deleting one row and one column is a sum of products of at most $n-1$ linear or constant factors, so a nonzero minor of this kind has degree at most $n-1$. Write $\operatorname{adj}B=\sum_{j=0}^{n-1}B_jx^j$, set $B_{-1}=B_n=0$, and write $\chi_A=\sum_{k=0}^n c_kx^k$. Comparing coefficients gives
$$B_{k-1}-AB_k=c_kI\qquad(0\le k\le n).$$
Multiply each on the left by $A^k$ and sum to get
$$\chi_A(A)=\sum_{k=0}^n A^k B_{k-1}-\sum_{k=0}^n A^{k+1}B_k=0.$$
After omitting zero endpoint terms, the sums differ only by an index shift. Composition of linear maps corresponds to matrix multiplication, and addition and scalar multiplication also correspond termwise. Thus the matrix of $\chi_T(T)$ is 

> continued in proofs/imp.cayley-hamilton.en.3.md
