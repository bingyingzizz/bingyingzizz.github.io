# imp.continuous-integral-norm · implication · draft translation

**Exclude a continuous limit.** If $f_n$ converges in integral norm to $f\in V$, then for any $0<b<a$, all sufficiently large $n$ satisfy
$$\int_0^b|f(t)|\,\mathrm dt\le\|f-f_n\|_1,\qquad
\int_a^1|f(t)-1|\,\mathrm dt\le\|f-f_n\|_1.$$
Let $n$ tend to infinity; both integrals are zero. By the previous positivity argument, $f$ is identically zero on $[0,b]$ and identically one on $[a,1]$. Since $b$ can approach $a$ arbitrarily closely, continuity from the left gives $f(a)=0$, contradicting $f(a)=1$. Thus this Cauchy sequence has no limit in $V$, so by the definition of completeness $V$ with the integral norm is incomplete.

[Chinese original](./imp.continuous-integral-norm.md)
