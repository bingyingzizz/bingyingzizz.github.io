# imp.sylow · implication · draft translation

prop.sylow-containment + prop.normalizer-maximal + thm.orbit-stabilizer + thm.lagrange + lem.p-group-fixed-count ⇒ thm.sylow

Count the orbit under the whole group, then use the subgroup's fixed points to obtain the congruence

**First let $G$ act.** Conjugation preserves subgroup order, so $g\cdot S=gSg^{-1}$ defines an action of $G$ on $\operatorname{Syl}_p(G)$. By conjugacy of Sylow subgroups, all Sylow $p$-subgroups form a single orbit under conjugation. The stabilizer of $P$ is precisely the normalizer $N_G(P)$. The orbit–stabilizer theorem gives $n_p=[G:N_G(P)]$. By Lagrange's theorem,
$$m=[G:P]=[G:N_G(P)]\,[N_G(P):P],$$
so $n_p\mid m$. By the defining maximality of the normalizer, $n_p=1$ is equivalent to normality of $P$.

> continued in proofs/imp.sylow.en.2.md
