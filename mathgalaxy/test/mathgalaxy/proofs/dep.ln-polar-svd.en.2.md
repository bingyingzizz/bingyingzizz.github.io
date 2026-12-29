# dep.ln-polar-svd · implication (derived) · draft translation

Take a singular value decomposition $A=U\Sigma V^{\dagger}$. Suppose there are $r$ positive singular values, listed first. Replace the positive entries of $\Sigma$ by $1$ to obtain the rectangular matrix $J$. Let $D_n$ and $D_m$ be the singular-value diagonal matrices padded with zeros to orders $n$ and $m$ respectively. Then $\Sigma=JD_n=D_mJ$. By uniqueness of positive semidefinite square roots, $P=VD_nV^{\dagger}$ and $Q=UD_mU^{\dagger}$. Thus $W=UJV^{\dagger}$ satisfies $A=WP=QW$. Consider the columns of $V$. The first $r$ form an orthonormal family, which this map sends to the corresponding columns of $U$. These first $r$ output vectors span $\operatorname{im}A$. This isometry is the only possible choice since 

> continued in proofs/dep.ln-polar-svd.en.3.md
