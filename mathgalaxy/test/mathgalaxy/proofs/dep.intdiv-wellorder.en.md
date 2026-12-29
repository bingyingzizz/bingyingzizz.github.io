# dep.intdiv-wellorder · implication · draft translation

thm.int-ring + prop.nat-well-order ⇒ thm.int-division

Taking the least element of the nonempty set of nonnegative remainders, with uniqueness from $|r-r'|<|b|$

**Existence.** First suppose $b>0$. Let $S=\{a-qb:q\in\mathbb{Z},\ a-qb\ge0\}$. Taking $q=-|a|$ gives $a-qb=a+|a|b\ge a+|a|\ge0$ ($b\ge1$), so $S\ne\emptyset$; it is a nonempty subset of $\mathbb{N}$. By `prop.nat-well-order`, $S$ has a minimum. Take $r=\min S$, with $r=a-qb$. If $r\ge b$, then $r-b=a-(q+1)b\ge0$, a smaller candidate, contradicting minimality. Hence $0\le r<b$. When $b<0$, applying the result to $|b|$ gives $a=q'|b|+r$, and take $q=-q'$.

> continued in proofs/dep.intdiv-wellorder.en.2.md
