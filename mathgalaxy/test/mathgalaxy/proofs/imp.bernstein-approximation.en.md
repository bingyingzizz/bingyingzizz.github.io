# imp.bernstein-approximation · implication · draft translation

thm.uniform-continuity-compact + cor.heine-borel + prop.continuous-bounded-on-compact + thm.binomial + def.binomial-coefficient + prop.binomial-coefficient-laws ⇒ thm.bernstein-approximation

Control the uniform error using the second moment of the binomial weights

By `cor.heine-borel`, the closed interval is compact. By `prop.continuous-bounded-on-compact` and `thm.uniform-continuity-compact`, $f$ is bounded and uniformly continuous. Given $\varepsilon>0$, choose $\delta>0$ such that whenever $|s-t|<\delta$ one has $|f(s)-f(t)|<\varepsilon/2$.

> continued in proofs/imp.bernstein-approximation.en.2.md
