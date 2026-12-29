# imp.dct · implication · reviewed translation

lem.fatou + prop.L1-vector-space + prop.integrability-criteria + prop.nonnegative-integral-order ⇒ thm.dct

Fatou's lemma $\implies$ dominated convergence theorem

Set all functions to zero on the union of the measurable null sets where convergence or any domination condition fails. This preserves the integrals. We now have $|f|\le g$, so $f$ is integrable. First suppose the functions are real-valued. Apply Fatou’s lemma separately to the nonnegative sequences $g-f_n$ and $g+f_n$. Linearity of integration gives

$$\int g-\int f\le\int g-\limsup_n\int f_n,\qquad \int g+\int f\le\int g+\liminf_n\int f_n.$$

> continued in proofs/imp.dct.en.2.md
