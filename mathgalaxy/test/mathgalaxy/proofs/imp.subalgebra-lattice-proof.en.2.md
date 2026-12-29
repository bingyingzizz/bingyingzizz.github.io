# imp.subalgebra-lattice-proof · implication · draft translation

Take any $f\in A$. If $M=\|f\|_\infty=0$, then $|f|=0\in A$. Otherwise, take $u=(f/M+1)/2\in A$, whose values lie in $[0,1]$. By `thm.bernstein-approximation`, there exist real polynomials $P_n$ converging uniformly on $[0,1]$ to $h(t)=|2t-1|$. Since $A$ contains constants and is closed under multiplication, $MP_n(u)\in A$, and
$$\|MP_n(u)-|f|\|_\infty\le M\sup_{0\le t\le1}|P_n(t)-h(t)|\to0.$$
Closedness gives $|f|\in A$. Applying to $f,g\in A$ the formulas
$$\max(f,g)=(f+g+|f-g|)/2,\qquad\min(f,g)=(f+g-|f-g|)/2$$
gives the desired conclusion.

[Chinese original](./imp.subalgebra-lattice-proof.md)
