# imp.fa-extension · implication · draft translation

**Defining the extension.** For $x\in E$, density and the axiom of choice give $g_n\in G$ such that $\|g_n-x\|<1/n$. By `prop.operator-norm`,
$$\|u(g_n)-u(g_m)\|\le\|u\|\,\|g_n-g_m\|\le\|u\|(1/n+1/m).$$
Thus $(u(g_n))$ is a Cauchy sequence, and completeness of $F$ allows us to define $\tilde u(x)=\lim_{n\to\infty}u(g_n)$. For any other sequence $g_n'\in G$ tending to $x$, we also have
$$\|u(g_n)-u(g_n')\|\le\|u\|\bigl(\|g_n-x\|+\|x-g_n'\|\bigr)\to0.$$
Hence any approximating sequence gives the same value; in particular, a constant sequence can be taken on $G$.

> continued in proofs/imp.fa-extension.en.3.md
