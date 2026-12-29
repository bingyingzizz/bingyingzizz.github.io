# imp.fa-uniform-eq-pointwise · implication · reviewed translation

def.uniformly-equicontinuous + def.equicontinuous ⇒ prop.uniform-equicontinuity-pointwise

Uniform equicontinuity $\implies$ pointwise equicontinuity

Suppose $\mathcal{H}$ is uniformly equicontinuous. Fix $x_0 \in K$ and $\varepsilon > 0$.
By definition there exists $\eta > 0$ such that $\delta(x, x_0) < \eta$ implies for every $f$ that $d(f(x), f(x_0)) < \varepsilon$.
The neighborhood $U = B(x_0, \eta)$ then satisfies the definition of pointwise equicontinuity. ∎

Uniform equicontinuity implies equicontinuity. The converse fails in general (see `def.uniformly-equicontinuous`) but holds on compact metric spaces.

[Chinese original](./imp.fa-uniform-eq-pointwise.md)
