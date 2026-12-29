# imp.cond-projectives · implication · draft translation

**Enough projectives.** Given a condensed set $X$, on a small skeleton of free test spaces, take for each $F$ and $x\in X(F)$ a copy of $h_F$. By `prop.cond-limits-colimits` their coproduct $P$ exists. The morphism corresponding to $x$ maps each summand into $X$; jointly these give $p:P\to X$. At $F$, the section $x$ is the image of $\mathrm{id}_F$ in that summand. Thus every $P(F)\to X(F)$ is surjective, so by `prop.cond-epi`, $p$ is epic. Given a morphism out of $P$ and an epimorphism onto its target, restrict to each summand, choose lifts simultaneously by `ax.choice` and combine by the coproduct universal property. Thus $P$ is projective.

> continued in proofs/imp.cond-projectives.en.3.md
