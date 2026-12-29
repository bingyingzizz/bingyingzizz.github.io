# imp.acyclic-to-injective-null · implication · draft translation

Suppose $A^{\bullet}$ is acyclic and $J^{\bullet}$ is a bounded below complex of injective objects. Then every cochain map $\varphi : A \to J$ is null-homotopic. Inductively in $n$, construct $s^{n} : A^{n} \to J^{n-1}$ such that $\varphi^{n-1} = d s^{n-1} + s^{n} d$. (If $J^n=0$ holds for $n<N$, take $s^n=0$ for all $n\le N$, and the identity then holds automatically below $N$.) Suppose the construction has reached $s^{n}$. Put $\chi = \varphi^{n} - d s^{n} : A^{n} \to J^{n}$. Then
$$\chi d = d \varphi^{n-1} - d s^{n} d = d(\varphi^{n-1} - s^{n} d) = d d s^{n-1} = 0.$$
so $\chi$ factors through $A^{n}/\operatorname{im} d^{n-1}$. By acyclicity, $\operatorname{im} d^{n-1}=\ker d^n$; using the coimage

> continued in proofs/imp.acyclic-to-injective-null.en.3.md
