# imp.kummer-ratio · implication (derived) · draft translation

thm.kummer + def.limsup-liminf + thm.p-series ⇒ thm.ratio-test

Use a constant auxiliary sequence in the Kummer test

In `thm.kummer` take $c_n=1$; then $K_n=a_n/a_{n+1}-1$.

If $0\le q<1$, take $q<r<1$. Eventually $a_{n+1}/a_n<r$, so by `def.limsup-liminf` we get $\liminf K_n\ge 1/r-1>0$. The convergence condition in Kummer's test implies convergence of $\sum a_n$.

If $1<q\le+\infty$, eventually $a_{n+1}/a_n>1$, hence $K_n<0$. Also, the sum of the first $N$ terms of $\sum 1/c_n$ is $N$, so that series diverges. By the divergence condition in Kummer's test, $\sum a_n$ diverges.

> continued in proofs/imp.kummer-ratio.en.2.md
