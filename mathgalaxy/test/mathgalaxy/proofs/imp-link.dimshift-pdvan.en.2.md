# imp-link.dimshift-pdvan · implication · draft translation

By `thm.ext-balanced`, a projective resolution of length at most $n$ gives zero terms after applying Hom for $k>n$, so $(1)\implies(3)$. The implication $(3)\implies(4)$ is obtained by taking $k=n+1$. By `thm.mod-enough-projectives`, choose any projective resolution of $M$, put $\Omega^0 M=M$, and denote successive kernels by $\Omega^{i+1}M$. If (4) holds, apply `prop.dimension-shift` successively to left modules viewed over the opposite ring, a total of $n$ times (no shift when $n=0$) to obtain $\operatorname{Ext}^1(\Omega^nM,N)=0$ for all $N$. Now take a surjection from a free module onto $\Omega^n M$, and let $N$ be its kernel. By `thm.ext1-extensions`, the corresponding extension class is zero, so the surject

> continued in proofs/imp-link.dimshift-pdvan.en.3.md
