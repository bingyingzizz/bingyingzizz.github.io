# imp.gradient-directions · implication · draft translation

Expand $v$ in the standard basis. By `prop.differential-directions`, $Df(a)e_j=\partial_j f(a)$. Hence $D_vf(a)=Df(a)v=\sum_jv_j\partial_jf(a)$, which is exactly the inner product of the column vector of partial derivatives with $v$. If another vector gives the same inner product, successively choosing $v=e_j$ shows that all of its coordinates agree. The Cauchy–Schwarz inequality gives the upper bound $\|\nabla f(a)\|$ among unit vectors. If the gradient is nonzero, denote the normalized gradient by $u$. Then $u$ attains the bound, and every unit vector $v$ attaining it satisfies $\|u-v\|^2=2-2\langle u,v\rangle=0$. If the gradient is zero, all unit vectors attain the bound.

> continued in proofs/imp.gradient-directions.en.3.md
