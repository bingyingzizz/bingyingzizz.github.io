# imp.fa-baire-complete · implication · draft translation

First suppose $X$ is a complete metric space and $O_n$ are dense open sets. Take any nonempty open set $U_0$. If $U_{n-1}$ is nonempty and open, then $U_{n-1}\cap O_n$ is nonempty and open, and contains an open ball $B(x_n,s_n)$. Set $r_n=\min\{s_n/2,1/(2n)\}$ and $U_n=B(x_n,r_n)$. By the triangle inequality, $\overline{U_n}$ is contained in the closed ball centered at $x_n$ of radius $r_n$, so it remains in the intersection. Apply the principle of dependent choice to such finite initial segments to obtain an entire sequence of these balls. For $m,k\ge n$, both $x_m,x_k$ lie in $U_n$, so their distance is less than $2/n$. By the Archimedean property, the sequence of centers is Cauchy and by completeness conve

> continued in proofs/imp.fa-baire-complete.en.3.md
