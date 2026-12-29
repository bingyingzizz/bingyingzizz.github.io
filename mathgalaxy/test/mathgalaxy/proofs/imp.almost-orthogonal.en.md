# imp.almost-orthogonal · implication · draft translation

def.normed-space + def.norm + def.closed-set + def.subspace + thm.real-ordered-field + prop.real-sup-approximation + def.sup-inf ⇒ lem.almost-orthogonal

Choosing an approximate nearest point and normalizing

Choose $x \notin F$. Since $F$ contains zero, the set of distances is nonempty and bounded below by zero, so by the infimum property it has an infimum. Since $F$ is closed, some positive-radius open ball centered at $x$ is disjoint from $F$; hence $d := d(x, F) > 0$. Since $d/(1-\varepsilon)>d$, by the definition of the infimum we can choose $y' \in F$ so that $\|x - y'\| \le d/(1 - \varepsilon)$. Let $e = (x - y')/\|x - y'\|$.

For every $y \in F$, $y' + \|x - y'\|\,y \in F$, and therefore

> continued in proofs/imp.almost-orthogonal.en.2.md
