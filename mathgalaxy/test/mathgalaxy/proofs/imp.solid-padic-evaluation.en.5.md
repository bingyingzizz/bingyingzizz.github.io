# imp.solid-padic-evaluation · implication · draft translation

**Kernel and topology.** Put $g_{-1}=0$; then $((T-p)g)_k=g_{k-1}-pg_k$. Every coordinate is continuous, so multiplication by $T-p$ is continuous. Since $R$ has no $p$-torsion, comparing coefficients in turn shows that it is injective. The partial sum of the evaluation up to the $k$-th term equals $-p^{k+1}g_k$, so the limit is zero. Conversely, if $f(p)=0$, put
$$g_k=-p^{-k-1}\sum_{n=0}^k f_np^n.$$
The finite sum is the negative of the corresponding tail sum, so it belongs to $p^{k+1}\mathbb Z_p$. When $R=\mathbb Z$, by `cor.p-adic-residue-quotients` it also belongs to $p^{k+1}\mathbb Z$. Hence $g_k\in R$, and subtracting consecutive partial sums gives $g_{k-1}-pg_k=f_k$. On the kernel each $g_k$ 

> continued in proofs/imp.solid-padic-evaluation.en.6.md
