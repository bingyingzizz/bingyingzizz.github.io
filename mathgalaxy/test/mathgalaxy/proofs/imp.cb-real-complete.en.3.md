# imp.cb-real-complete · implication · draft translation

Suppose $(g_n)$ is a Cauchy sequence in $C_b(X)$ with respect to $\|\cdot\|_\infty$. It is uniformly Cauchy, so by `prop.uniform-cauchy-criterion` there is a real-valued function $g$ such that $g_n$ converges uniformly to $g$. Choose $N$ such that for every $x$, $|g_N(x)-g(x)|<1$. By `thm.uniform-limit-continuous`, $g$ is continuous; moreover, $|g|\le|g_N|+1$, so $g$ is bounded. The boundedness and continuity just established imply $g\in C_b(X)$, and `prop.uniform-sup-criterion` gives $\|g_n-g\|_\infty\to0$. If $X$ is nonempty and compact, then by the Archimedean property, for any continuous real-valued function $h$, the open cover $h^{-1}((-n,n))$ (positive integers $n$) has a finite subcover. Taking the lar

> continued in proofs/imp.cb-real-complete.en.4.md
