# imp.sylvester · implication · reviewed translation

Conversely suppose all $D_k>0$. The sole entry of the leading block of order one is $D_1>0$. Suppose the leading block of order $k-1$, $B$, is positive definite. Then $\det B=D_{k-1}>0$, and the determinant criterion for invertibility shows that $B$ is invertible. Set $u=B^{-1}b$, where
$$A_k=\begin{pmatrix}B&b\\b^{\dagger}&a\end{pmatrix}.$$
Subtract from the last column the linear combination of the preceding columns with coefficients $u$. Multilinearity and alternation of the determinant in its columns leave its value unchanged. Laplace expansion along the last column yields $D_k=D_{k-1}(a-b^{\dagger}u)$. Thus $d=a-b^{\dagger}u>0$. Expanding using $Bu=b$ and $B^{\dagger}=B$ gives


> continued in proofs/imp.sylvester.en.3.md
