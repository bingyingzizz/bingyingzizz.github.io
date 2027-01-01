# imp.monotone-jumps · implication · draft translation

First suppose $f$ is nondecreasing. At an interior point $x$ set $l_x=\sup_{t<x}f(t)$ and $r_x=\inf_{t>x}f(t)$, where $t\in I$. The two sets are nonempty and have $f(x)$ as an upper and a lower bound respectively. Thus $l_x\le f(x)\le r_x$. Given $\varepsilon>0$, take $s<x$ such that $f(s)>l_x-\varepsilon$. Then for $s<t<x$ we have $l_x-\varepsilon<f(t)\le l_x$. Similarly take $u>x$ with $f(u)<r_x+\varepsilon$, so that for $x<t<u$ we have $r_x\le f(t)<r_x+\varepsilon$. This establishes the one-sided limits. By the two-sided limit criterion, discontinuity occurs precisely when $l_x<r_x$.
If $x<y$, then $r_x\le f((x+y)/2)\le l_y$. Thus the jump intervals $(l_x,r_x)$ are pairwise disjoint. Enume

> continued in proofs/imp.monotone-jumps.en.3.md
