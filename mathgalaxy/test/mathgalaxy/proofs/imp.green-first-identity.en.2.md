# imp.green-first-identity · implication · draft translation

By `prop.riemannian-gradient-well-defined`, both $Y=\nabla_g v$ and $uY$ are smooth vector fields. Applying the product rule for divergence and the definition of the Laplace–Beltrami operator gives
$$\operatorname{div}_g(uY)=u\operatorname{div}_g Y+\mathrm du(Y)=u\Delta_gv+g(\nabla_gu,\nabla_gv).$$
The last step uses the characterization of the Riemannian gradient. On the boundary, $g(uY,N)=u\,\mathrm dv(N)=u\,\partial_Nv$. Since $M$ is compact, oriented, and smooth up to the boundary, apply the divergence theorem and substitute the two displayed expressions into the volume and boundary integrals respectively to obtain the conclusion. In dimension zero the vector fields vanish and the boundary is empty, so 

> continued in proofs/imp.green-first-identity.en.3.md
