# imp.finite-p-group-nilpotent · implication · draft translation

Consider the upper central series $Z_0=\{e\}\le Z_1\le\cdots$. If $Z_i\ne G$, then by Lagrange's theorem and uniqueness of prime factorization the quotient group $G/Z_i$ is a nontrivial finite $p$-group. By the nontrivial center theorem, its center has at least $p$ elements. The elements of $Z_{i+1}$ represent precisely these distinct cosets of $Z_i$, so
$$[Z_{i+1}:Z_i]=|Z(G/Z_i)|\ge p.$$
Thus until we reach $G$, each step multiplies the order of the subgroup by at least $p$. If $n=0$, then $Z_0=G$. In general, the group has order only $p^n$, so at most $n$ steps suffice to reach $G$. The criterion relating the upper and lower central series gives the result.

[Chinese original](./imp.finite-p-group-nilpotent.md)
