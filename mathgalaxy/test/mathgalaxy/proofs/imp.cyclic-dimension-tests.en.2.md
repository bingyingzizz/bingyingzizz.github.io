# imp.cyclic-dimension-tests · implication · reviewed translation

By `thm.mod-enough-injectives` choose an injective resolution of $M$, writing $C_0=M$, $C_{k+1}=I^k/C_k$. By `thm.ext-balanced` the tail starting at $I^n$ yields $\operatorname{Ext}^{n+1}_R(R/J,M)\cong\operatorname{Ext}^1_R(R/J,C_n)$. The latter is the cokernel of $\operatorname{Hom}_R(R,C_n)\to\operatorname{Hom}_R(J,C_n)$: splicing a projective resolution of $J$ to the left of $R\to R/J$ identifies degree-one cocycles with maps factoring through $J$. Thus vanishing for every $J$ is equivalent to injectivity of $C_n$ (`thm.baer-criterion`), and truncation gives a resolution of length at most $n$. The converse follows from `prop.id-vanishing`.

> continued in proofs/imp.cyclic-dimension-tests.en.3.md
