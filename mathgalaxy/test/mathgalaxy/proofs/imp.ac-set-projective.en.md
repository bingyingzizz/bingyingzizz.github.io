# imp.ac-set-projective · implication · draft translation

ax.choice + def.choicefn + def.projective-object + prop.set-mono-epi + def.universe + prop.universe-closure ⇒ prop.set-projective-choice

Choose points in fibers of a surjection and lift the identity along a surjection

By `prop.set-mono-epi`, epimorphisms in the category of sets are precisely surjections.

Assume the axiom of choice. Given a surjection $q:B\to Y$ between $U$-small sets and a map $h:X\to Y$, by `prop.universe-closure` each fiber $q^{-1}(h(x))$, as a subset of $B$, is $U$-small and nonempty, and the index set $X$ is $U$-small. Take a choice function $x\mapsto b_x$ for this family; then $q(b_x)=h(x)$ gives the lift. Thus each $X$ is projective.

> continued in proofs/imp.ac-set-projective.en.2.md
