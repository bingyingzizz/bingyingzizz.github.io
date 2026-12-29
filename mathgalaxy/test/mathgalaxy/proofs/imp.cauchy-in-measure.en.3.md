# imp.cauchy-in-measure · implication · draft translation

**④ Limit.** $N:=\bigcap_kF_k$ satisfies $\mu(N)\le\inf_k2^{1-k}=0$. For $x\notin N$ there is $k$ such that $x\notin F_k$; by ③, $(g_j(x))_j$ is a Cauchy sequence. It converges by the Cauchy criterion for real sequences; in the complex-valued case consider the real and imaginary parts separately. Set $f=\lim g_j$ on $N^c=\bigcup_kF_k^c$ and $f=0$ on $N$. The function $f$ is measurable (first change each subsequence term to zero on the measurable set $N$; the resulting sequence of measurable functions converges everywhere, then use `prop.measurable-closure`), and $g_j\to f$ a.e.

> continued in proofs/imp.cauchy-in-measure.en.4.md
