# imp.metric-convergence-equiv · implication · draft translation

def.metric-convergence + def.topological-convergence + prop.metric-ball-basis + def.metric-space ⇒ prop.metric-convergence-equiv

Relate neighborhoods and open balls in both directions

**Metric convergence implies topological convergence.** Suppose $x_n\to x$ in the metric sense and take at $x$ any neighborhood $U$. By `prop.metric-ball-basis` there is $r>0$ such that $B(x,r)\subseteq U$. In the metric convergence condition take $\varepsilon=r$, obtaining $N$ such that when $n\ge N$ we have $x_n\in B(x,r)\subseteq U$. This is precisely convergence of the net with positive integers as indices to $x$, with at most finitely many exceptional indices.

> continued in proofs/imp.metric-convergence-equiv.en.2.md
