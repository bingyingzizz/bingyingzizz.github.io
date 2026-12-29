# imp.archimedean-prime-field · implication · draft translation

For integers $a,b\ge2$, repeatedly apply division with remainder to expand $a^M$ in base $b$, writing it as $\sum_{j=0}^{s_M}c_jb^j$, where $0\le c_j<b$, and $b^{s_M}\le a^M$. Write $\log_b a=\log a/\log b$; using `def.log-function`, the fact in `prop.exp-real-range` that the natural logarithm is the inverse of the strictly increasing real exponential, and the product formula in `prop.log-properties`, we get $s_M\le M\log_b a$. The triangle inequality and $|c_j|\le C_b:=\max_{0\le c<b}|c|$ give
$$|a|^M\le C_b(s_M+1)\max(1,|b|)^{s_M}.$$
Since $C_b\ge1$ (take $c=1$), we have $1\le C_b(s_M+1)=O(M)$, and its $M$-th root tends to one as established above. Write $B=\max(1,|b|)$; by mon

> continued in proofs/imp.archimedean-prime-field.en.6.md
