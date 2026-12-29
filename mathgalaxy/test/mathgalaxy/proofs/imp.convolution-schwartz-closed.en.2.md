# imp.convolution-schwartz-closed · implication · draft translation

**Differentiation.** Fix a positive integer $N$ and let $x\in[-N,N]$. $\partial_x\bigl(f(x-s)g(s)\bigr)=f'(x-s)g(s)$ exists everywhere, $|f'(x-s)g(s)|\le\|f'\|_\infty|g(s)|$, with dominating function $\|f'\|_\infty|g|\in L^1$ independent of $x$ (`lem.schwartz-integrable-bounded`). `thm.differentiate-under-integral`(b) gives differentiability of $f*g$ on $(-N,N)$. As $N$ is arbitrary, $(f*g)'=f'*g$. By `prop.schwartz-closed-derivative-x`, $f^{(n)}\in\mathcal S$; induction gives $(f*g)^{(n)}=f^{(n)}*g$ and therefore $f*g\in C^\infty$. Commutativity also gives $(f*g)^{(n)}=(g*f)^{(n)}=g^{(n)}*f=f*g^{(n)}$.

> continued in proofs/imp.convolution-schwartz-closed.en.3.md
