# imp.euler-maclaurin · implication · draft translation

Suppose $m\ge1$. By `prop.bernoulli-identities`, $B_n(0)=B_n$ holds, and when $n\ge2$, $B_n(1)-B_n(0)=n\cdot0^{n-1}=0$. Write $P_n(x)=B_n(\{x\})$ (the periodic Bernoulli polynomials). Then $P_1(x)=\{x\}-\frac12$; for $n\ge2$, $P_n'=nP_{n-1}$ away from integers, while $P_n$ is continuous at integers, with value $B_n$. Also $B_{2r+1}=0$ ($r\ge1$).
**Step 1.** Integrate by parts on $[k,k+1]$ (`prop.integration-by-parts`, and $f\in C^{2m}$, so it is integrable):
$$\int_k^{k+1}P_1(x)f'(x)\,dx=\Bigl[(x-k-1/2)f(x)\Bigr]_k^{k+1}-\int_k^{k+1}f=\frac{f(k+1)+f(k)}{2}-\int_k^{k+1}f .$$
(Integration by parts here uses the interior polynomial $x-k-1/2$ and its one-sided endpoint values; hence substitute 

> continued in proofs/imp.euler-maclaurin.en.3.md
