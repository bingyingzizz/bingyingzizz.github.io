# imp-link.dimshift-pdvan · implication · reviewed translation

By `thm.ext-balanced`, a projective resolution of length at most $n$ yields, after applying Hom, terms that vanish for $k>n$; hence $(1)\implies(3)$. $(3)\implies(4)$ is the case $k=n+1$. By `thm.mod-enough-projectives`, take any projective resolution of $M$, put $\Omega^0 M=M$, and let $\Omega^{i+1}M$ denote the corresponding kernels. If (4) holds, applying `prop.dimension-shift` to left modules over the opposite ring successively, $n$ times in total (no shift when $n=0$), gives $\operatorname{Ext}^1(\Omega^nM,N)=0$ for all $N$. Now take any surjection from a free module onto $\Omega^n M$ and let $N$ be its kernel; by `thm.ext1-extensions` the corresponding extension class is zero, so the surjection splits. I

> continued in proofs/imp-link.dimshift-pdvan.en.3.md
