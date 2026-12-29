# imp.monotone-jumps · implication · draft translation

If $x<y$, then $r_x\le f((x+y)/2)\le l_y$. Thus the jump intervals $(l_x,r_x)$ are pairwise disjoint. In increasing order of $|m|+n$, list all fractions $m/n$ ($m\in\mathbb Z,n\ge1$, ordering ties by $m$). Every jump interval contains an entry of this list, because one can choose $n(r_x-l_x)>1$ and then take $m=\lfloor nl_x\rfloor+1$. Assign to each jump point the first index whose entry lies in its jump interval. Distinct jump points receive distinct indices. This injection into the natural numbers shows that there are at most countably many jump points. In the nonincreasing case, apply the preceding argument to $-f$.

[Chinese original](./imp.monotone-jumps.md)
