# imp.leray-acyclicity · implication · draft translation

**Induction on cocycles.** Write $Z^n=\ker(C^n\to C^{n+1})$. Since $C$ is acyclic, by `prop.cycle-boundary-sequences` we have short exact sequences
$$0\to Z^n\to C^n\to Z^{n+1}\to0.$$
For sufficiently small $n$, $Z^n=0$. Suppose $Z^n$ is right $F$-acyclic. By `thm.derived-long-exact`, for $q\ge1$ there is the exact segment
$$R^qF(C^n)\to R^qF(Z^{n+1})\to R^{q+1}F(Z^n).$$
By `def.f-acyclic`, both end terms are zero, so $R^qF(Z^{n+1})=0$. Negative-degree derived functors vanish by `prop.right-derived-zero-left-exact`, and the degree-zero comparison is an isomorphism by `prop.left-exact-iff-R0`, so $Z^{n+1}$ is also right $F$-acyclic. Thus every $Z^n$ satisfies $R^1F(Z^n)=0$. The same long exact sequence near degre

> continued in proofs/imp.leray-acyclicity.en.4.md
