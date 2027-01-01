# imp.rn-change-of-measure · implication · draft translation

**Signed measures.** Take $h_\pm=d\nu^\pm/d\mu$. As at least one of the two measures is finite, $h_+-h_-$ has a well-defined extended integral, and its integral over each measurable set is the value of $\nu$ on that set. Uniqueness of the density gives $d\nu/d\mu=h_+-h_-$ almost everywhere. If $g\in L^1(\nu)=L^1(|\nu|)$, then $\nu^\pm\le|\nu|$ implies that $g$ is integrable with respect to each of the two measures $\nu^\pm$. By `def.integral-signed-measure`,
$$\int g\,d\nu=\int g\,d\nu^+-\int g\,d\nu^-=\int gh_+\,d\mu-\int gh_-\,d\mu.$$
The last equality applies the positive-measure formula to each part separately, so both $gh_+$ and $gh_-$ are integrable. Subtracting by linearity 

> continued in proofs/imp.rn-change-of-measure.en.6.md
