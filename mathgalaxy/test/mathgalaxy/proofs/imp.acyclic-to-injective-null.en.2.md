# imp.acyclic-to-injective-null · implication · draft translation

Let $A^{\bullet}$ be acyclic and $J^{\bullet}$ a bounded-below complex of injective objects; then every cochain map $\varphi : A \to J$ is null-homotopic. By induction on $n$, construct $s^{n} : A^{n} \to J^{n-1}$ with $\varphi^{n-1} = d s^{n-1} + s^{n} d$ (if $J^n=0$ holds for $n<N$, take $s^n=0$ for all $n\le N$; then the identity holds automatically below $N$). Suppose $s^{n}$ has been constructed, and put $\chi = \varphi^{n} - d s^{n} : A^{n} \to J^{n}$. Then
$$\chi d = d \varphi^{n-1} - d s^{n} d = d(\varphi^{n-1} - s^{n} d) = d d s^{n-1} = 0.$$
Hence $\chi$ factors through $A^{n}/\operatorname{im} d^{n-1}$. By acyclicity, $\operatorname{im} d^{n-1}=\ker d^n$, and then by the coimage-to-image i

> continued in proofs/imp.acyclic-to-injective-null.en.3.md
