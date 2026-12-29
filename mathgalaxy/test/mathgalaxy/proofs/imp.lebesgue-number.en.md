# imp.lebesgue-number · implication · draft translation

def.compact + def.lebesgue-number + def.metric-space ⇒ lem.lebesgue-number

Halving the radii before taking a finite subcover

If $X$ is empty, any positive number suffices. Otherwise consider all balls $B(x,r)$ with $r>0$ and with $B(x,2r)$ contained in a cover member. Openness ensures that every point is the center of some such ball. Compactness gives a finite subcover $B(x_i,r_i)$; set $\lambda=\min_i r_i>0$.

If $A$ is nonempty and $\operatorname{diam}A<\lambda$, choose $a\in A$ and select $i$ such that $a\in B(x_i,r_i)$. For each $y\in A$,
$$d(y,x_i)\le d(y,a)+d(a,x_i)<\lambda+r_i\le 2r_i.$$
Thus all of $A$ is contained in the same ball $B(x_i,2r_i)$, hence in some cover member.

[Chinese original](./imp.lebesgue-number.md)
