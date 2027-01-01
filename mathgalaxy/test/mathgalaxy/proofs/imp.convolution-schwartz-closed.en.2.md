# imp.convolution-schwartz-closed · implication · reviewed translation

**Differentiation.** Fix a positive integer $N$ and let $x\in[-N,N]$. The derivative $\partial_x\bigl(f(x-s)g(s)\bigr)=f'(x-s)g(s)$ exists everywhere and satisfies $|f'(x-s)g(s)|\le\|f'\|_\infty|g(s)|$. The dominating function $\|f'\|_\infty|g|\in L^1$ is independent of $x$ by `lem.schwartz-integrable-bounded`. Part (b) of `thm.differentiate-under-integral` makes $f*g$ differentiable on $(-N,N)$. Since $N$ is arbitrary, $(f*g)'=f'*g$. By `prop.schwartz-closed-derivative-x`, $f^{(n)}\in\mathcal S$; induction gives $(f*g)^{(n)}=f^{(n)}*g$, hence $f*g\in C^\infty$. Using commutativity once more yields $(f*g)^{(n)}=(g*f)^{(n)}=g^{(n)}*f=f*g^{(n)}$.

> continued in proofs/imp.convolution-schwartz-closed.en.3.md
