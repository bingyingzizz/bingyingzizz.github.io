# imp.fa-baire-tvs-ubp · implication · draft translation

ar is a homeomorphism, so $U$ is an open neighborhood of zero, and all of its points and all $i$ satisfy $\|T_ix\|<\varepsilon$. Translating and using $T_i(x+h)-T_ix=T_ih$ gives equicontinuity at every point.
If $X$ is normed and the family is equicontinuous, take $\varepsilon=1$ and choose $r>0$ so that the rescaled closed unit ball $rB_X=\{x:\|x\|\le r\}$ lies in that zero neighborhood. Then for $\|x\|\le1$ we have $\|T_ix\|\le1/r$, and uniform boundedness follows from the definition of the operator norm. Conversely, if $C=\sup_i\|T_i\|$ is finite, then $\|T_ix\|\le C\|x\|$, and equicontinuity follows from $\|x\|<\varepsilon/(C+1)$.

> continued in proofs/imp.fa-baire-tvs-ubp.en.4.md
