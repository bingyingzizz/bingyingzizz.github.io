# imp.gaussian-integral · implication · draft translation

**(b) Inner substitution.** Fix $x>0$, $N>0$. Take $\varphi(t)=xt$ on $[0,N/x]$; `prop.integration-substitution` gives $\int_0^Ng(y)dy=\int_0^{N/x}x\,e^{-\pi x^2t^2}dt$. Let $N\to\infty$; both sides increase by `prop.nonnegative-improper-lebesgue` to give $\int_0^\infty g(y)dy=\int_0^\infty x\,e^{-\pi x^2t^2}dt$ (equality of values in $(0,\infty]$).

**(c)** By `prop.exp-properties`, $J^2=\int_0^\infty\int_0^\infty x\,e^{-\pi(1+t^2)x^2}\,\mathrm{d}t\,\mathrm{d}x$. The integrand is nonnegative, so use `thm.tonelli` again to interchange integration order: $J^2=\int_0^\infty\Bigl(\int_0^\infty x\,e^{-\pi(1+t^2)x^2}dx\Bigr)dt$.

> continued in proofs/imp.gaussian-integral.en.3.md
