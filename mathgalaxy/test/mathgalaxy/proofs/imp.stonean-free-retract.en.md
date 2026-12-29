# imp.stonean-free-retract · implication · draft translation

def.stonean-space + prop.free-chaus-clopen + prop.closed-closure-laws ⇒ prop.stonean-free-retract

Take the ambient closure of the intersection with the dense discrete subset, then pull back along the retraction

**Free case.** By `prop.free-chaus-clopen`, subsets of $D$, denoted $A$, correspond bijectively to clopen subsets of $\beta D$ of the form $\overline A$, with inverse $U\mapsto U\cap D$. Taking $U=\beta D$ gives $\overline D=\beta D$, i.e. $D$ is dense. Let $U$ be an open set of $\beta D$. For $x\in U$ and any open neighborhood of $x$, denoted $N$, the nonempty open set $U\cap N$ meets $D$, hence $x\in\overline{U\cap D}$. Thus $\overline U=\overline{U\cap D}$ is clopen, so $\beta D$ is Stonean.

> continued in proofs/imp.stonean-free-retract.en.2.md
