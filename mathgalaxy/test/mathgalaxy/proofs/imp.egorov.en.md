# imp.egorov · implication · reviewed translation

def.ae-convergence + def.almost-uniform-convergence + prop.measure-basic + prop.measurable-closure ⇒ thm.egorov

At fixed tolerance the intersection of the tail exceptional sets lies in the set of points failing to converge to the prescribed limit, so continuity from above gives $n_k$

Suppose $f_n$ and $f$ are measurable, $f_n \to f$ almost everywhere and $\mu(X)<\infty$. Choose $N\in\mathcal{M}$ with $\mu(N)=0$ such that $f_n\to f$ on $N^c$.

**1. Exceptional sets.** For $k\ge1$ and $n\ge1$ put
$$E_n(k) = \bigcup_{m\ge n}\{x : |f_m(x)-f(x)|\ge k^{-1}\}\in\mathcal{M}.$$
For fixed $k$ the sets $E_n(k)$ decrease as $n$ increases.

> continued in proofs/imp.egorov.en.2.md
