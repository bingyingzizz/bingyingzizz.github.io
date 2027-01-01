# imp.real-power · implication · draft translation

**Addition of exponents.** Given real numbers $x,y$, for all rational $r<x,s<y$ the supremum definition gives $a^ra^s\le a^{x+y}$. Take the supremum first over $s$, then over $r$ (if $c>0$, then $u$ is an upper bound for all $ct$ precisely when $u/c$ is an upper bound for all $t$, so taking the supremum merely multiplies it by $c$), obtaining $a^xa^y\le a^{x+y}$. Conversely, if a rational number satisfies $t<x+y$, use `prop.archimedean-ordered-field-rational-density` to choose a rational $t-y<r<x$ and set $s=t-r<y$. Then $a^t=a^ra^s\le a^xa^y$, and taking the supremum over $t$ gives the reverse inequality.

> continued in proofs/imp.real-power.en.6.md
