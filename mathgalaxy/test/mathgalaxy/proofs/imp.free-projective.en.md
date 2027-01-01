# imp.free-projective · implication · draft translation

prop.free-chaus-universal + prop.chaus-quotient-equiv + ax.choice + def.projective-object ⇒ prop.free-projective

Lifting pointwise on the discrete set of generators of the free compact space

Let $P=\beta I$, and consider an epimorphism $p:T\to S$ and $u:P\to S$. By `prop.chaus-quotient-equiv`, epimorphisms between compact Hausdorff spaces are surjections. Use the axiom of choice to choose $t_i\in T$ for each point $i\in I$ of the discrete generating set, such that $p(t_i)=u(i)$. By `prop.free-chaus-universal`, this family extends uniquely to $v:P\to T$. Since $pv$ and $u$ agree on $I$, uniqueness of extension implies equality everywhere.

[Chinese original](./imp.free-projective.md)
