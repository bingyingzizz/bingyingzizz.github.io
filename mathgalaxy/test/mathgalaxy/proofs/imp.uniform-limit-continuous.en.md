# imp.uniform-limit-continuous · implication · draft translation

def.uniform-convergence + def.continuous-map + thm.triangle ⇒ thm.uniform-limit-continuous

Fixing one term and allocating the error via the triangle inequality

**Continuity of the limit.** Let $x_0 \in X$, and fix $\varepsilon > 0$. By the uniform convergence of the sequence, choose $n$ so that for **every** $x$ we have $|f_n(x) - f(x)| < \varepsilon / 3$. By continuity of $f_n$ at $x_0$, take the preimage of the open interval centered at $f_n(x_0)$ with radius $\varepsilon/3$ as a neighborhood of $x_0$, denoted $U$, such that whenever $x\in U$, $|f_n(x) - f_n(x_0)| < \varepsilon / 3$. Thus for $x\in U$,

> continued in proofs/imp.uniform-limit-continuous.en.2.md
