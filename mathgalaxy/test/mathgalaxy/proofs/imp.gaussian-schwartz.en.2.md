# imp.gaussian-schwartz · implication · reviewed translation

Using $(\exp x)'=\exp x$ and the chain and product rules (`thm.elementary-derivatives` and `thm.derivative-rules`), induction gives $g_a^{(n)}(x)=P_n(x)e^{-ax^2}$ with $P_0=1$ and $P_{n+1}=P_n'-2axP_n$. Thus $P_n$ is a polynomial of degree $n$ and $g_a$ is smooth. Given $k,n$, choose $C$ such that $|x|^k|P_n(x)|\le C(1+x^2)^m$, where $m=\lceil(k+n)/2\rceil$. The power series for the exponential (`def.exp-function`, with all terms nonnegative here) gives $e^{ax^2}\ge(ax^2)^m/m!$. For $|x|\ge1$ we have $(1+x^2)^m\le(2x^2)^m$, hence $(1+x^2)^me^{-ax^2}\le 2^mm!\,a^{-m}$. For $|x|\le1$ we have $(1+x^2)^me^{-ax^2}\le2^m$. Thus $\sup|x|^k|g_a^{(n)}|<\infty$. The identity 

> continued in proofs/imp.gaussian-schwartz.en.3.md
