# imp.smith-normal-form · implication · draft translation

First show that $a$ divides the first row. Suppose $b = B_{1j}$ is not divisible by $a$. Take $(a, b) = (d)$ and $d = ua + vb$, so $(d) \supset (a)$. Right multiply $B$ by the matrix acting on columns $1$ and $j$ as $\begin{pmatrix} u & -b/d \\ v & a/d \end{pmatrix}$ (with determinant $(ua+vb)/d = 1$ and inverse $\begin{pmatrix}a/d&b/d\\-v&u\end{pmatrix}$; both new columns are computed simultaneously from the old columns). The entry at $(1,1)$ becomes $d$, contradicting maximality. The first column is handled analogously by left multiplication. Thus elementary column and row operations can clear the remaining entries in the first row and first column while leaving $a$ unchanged. If there is only one row or one column, this

> continued in proofs/imp.smith-normal-form.en.4.md
