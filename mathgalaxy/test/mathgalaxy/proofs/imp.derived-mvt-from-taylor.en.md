# imp.derived-mvt-from-taylor · implication (derived) · draft translation

thm.taylor ⇒ thm.mvt

Taylor’s formula for $n=0$ is Lagrange’s mean value theorem

In `thm.taylor` take $n = 0$, $x_0 = a$ and $x = b$. Continuity of the derivative of order $0$ means precisely that $f$ is continuous on $[a,b]$. On $(a,b)$, differentiability of order $1$ simply means differentiability on $(a,b)$. These are exactly the hypotheses of the mean value theorem.

Only the term with $k = 0$ remains in the sum, giving $f(a)$. The denominator of the remainder is $(0+1)! = 1$ and the intermediate point lies strictly between the endpoints. Thus

$$f(b) = f(a) + f^{\prime}(\xi)\,(b-a), \qquad \xi \in (a,b),$$

which gives $f(b)-f(a) = f^{\prime}(\xi)\,(b-a)$. ∎

> continued in proofs/imp.derived-mvt-from-taylor.en.2.md
