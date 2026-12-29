# imp.fa-equi-uniform-lebesgue · implication (derived) · draft translation

By the Lebesgue number lemma, the cover $(U_a)_{a\in K}$ has a Lebesgue number $\lambda>0$. If $\delta(x,y)<\lambda$, the diameter of $\{x,y\}$ is less than $\lambda$, so both points lie in some $U_a$. Thus for every $f\in\mathcal H$, $d(f(x),f(y))\le d(f(x),f(a))+d(f(a),f(y))<\varepsilon$.

This shares two steps with the main proof: use equicontinuity to choose a common neighborhood for the entire family at each point, then apply the triangle inequality through the center point. The only difference is the origin of the uniform radius: here the Lebesgue number lemma is applied directly.

[Chinese original](./imp.fa-equi-uniform-lebesgue.md)
