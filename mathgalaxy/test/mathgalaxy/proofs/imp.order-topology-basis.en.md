# imp.order-topology-basis · implication · draft translation

def.order-topology + def.topology-base ⇒ prop.order-topology-basis

Computing finite intersections of open rays

By definition, all open rays form a subbasis for the order topology. Thus their finite intersections (including the empty intersection $X$) form a basis. The intersection of finitely many left rays $(-\infty,b_i)$ is $(-\infty,\min_i b_i)$, and the intersection of finitely many right rays $(a_j,+\infty)$ is $(\max_j a_j,+\infty)$. Hence every finite intersection is $X$, an open ray, or
$$(a,+\infty)\cap(-\infty,b)=(a,b),$$
When $a\ge b$, the last set is empty. Conversely, every listed set is the intersection of at most two open rays. This gives the first basis.

> continued in proofs/imp.order-topology-basis.en.2.md
