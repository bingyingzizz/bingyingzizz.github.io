# Spectral condition number of the normal equations　`prop.normal-equation-condition`
English entry · root `../`
[in graph](../#n=prop.normal-equation-condition)　·　[Chinese page (authoritative)](./prop.normal-equation-condition.md)

For example, take $t=2^{-27}$ and put
$$A=\begin{pmatrix}1&1\\t&0\\0&0\end{pmatrix},\qquad A^{\dagger}A=\begin{pmatrix}1+t^2&1\\1&1\end{pmatrix}.$$
The columns are linearly independent, and the determinant of the exact Gram matrix is $t^2>0$. With round-to-nearest in binary double precision, the next larger floating-point number after $1$ is $1+2^{-52}$, so $1+2^{-54}$ rounds to $1$. After entrywise computation, the two rows are identical. The thin QR method instead allows back substitution directly in the upper triangular factor; see `thm.least-squares`.

> continued in nodes/prop.normal-equation-condition.en.4.md
