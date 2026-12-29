# imp.continuous-partials · implication · draft translation

def.total-differential + def.partial-derivative + thm.mvt ⇒ thm.continuous-partials-differentiable

Apply the mean value theorem along successive coordinate segments

Suppose all partial derivatives exist in a neighborhood of $a$ and are continuous at $a$. For sufficiently small $h$, set $a_j=a+\sum_{\ell=1}^j h_\ell e_\ell$, so every segment of this polygonal path lies in $U$. Applying the one-variable mean value theorem to each component on each segment gives $f_i(a_j)-f_i(a_{j-1})=h_j\partial_j f_i(\xi_{ij})$, where $\xi_{ij}$ lies on that segment (for a segment of zero length take its endpoint).

> continued in proofs/imp.continuous-partials.en.2.md
