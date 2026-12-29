# imp.s1-tangent-bundle · implication · draft translation

thm.regular-level-set + prop.bundle-section-frame ⇒ ex.s1-tangent-bundle

Use the rotational velocity field to construct a global frame

The circle $S^1$ is the level set of $z\mapsto|z|^2$ on $\mathbb C=\mathbb R^2$ at value $1$. By `thm.regular-level-set`, $T_zS^1$ consists of vectors orthogonal to $z$ and is one-dimensional. Since $iz$ is orthogonal to $z$ and $|iz|=1$, the field $z\mapsto iz$ is nowhere zero and tangent to $S^1$. It is the restriction of a linear map on $\mathbb C$, hence smooth.

Since $TS^1$ has rank one, this section alone forms a global frame. By `prop.bundle-section-frame`, $TS^1$ is trivial, and the corresponding bundle isomorphism sends $(z,\lambda)$ to $\lambda\,iz$. ∎

[Chinese original](./imp.s1-tangent-bundle.md)
