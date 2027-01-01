# imp.tu-bianchi · implication · draft translation

def.curvature-tensor + prop.curvature-tensor-symmetries + def.ricci-curvature + def.affine-connection ⇒ thm.bianchi-identity

Applying the Jacobi identity to commutators of covariant derivatives and contracting twice

The first identity is the cyclic identity already proved in `prop.curvature-tensor-symmetries`. For the second, choose any coordinate chart and put $D_a=\nabla_{\partial_a}$. Coordinate vector fields commute, so $[D_b,D_c]=R(\partial_b,\partial_c)$ on vector fields. By associativity of operator composition, each term in the expanded cyclic sum of three nested commutators occurs once with each sign. Thus

$$0=\sum_{\mathrm{cyc}(a,b,c)}[D_a,[D_b,D_c]].$$

> continued in proofs/imp.tu-bianchi.en.2.md
