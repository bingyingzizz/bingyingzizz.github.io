# imp.monotone-jumps · implication · draft translation

First suppose $f$ is nondecreasing. At an interior point $x$, put $l_x=\sup_{t<x}f(t)$ and $r_x=\inf_{t>x}f(t)$, where $t\in I$. Both sets are nonempty, and $f(x)$ is an upper bound for the first and a lower bound for the second, so $l_x\le f(x)\le r_x$. Given $\varepsilon>0$, choose $s<x$ such that $f(s)>l_x-\varepsilon$. Then, whenever $s<t<x$, we have $l_x-\varepsilon<f(t)\le l_x$. Similarly, choose $u>x$ such that $f(u)<r_x+\varepsilon$; whenever $x<t<u$, we have $r_x\le f(t)<r_x+\varepsilon$. This establishes the one-sided limits. By the two-sided limit criterion, a discontinuity occurs exactly when $l_x<r_x$.

> continued in proofs/imp.monotone-jumps.en.3.md
