# imp.monoid-group-completion · implication · draft translation

**Construction.** Take the free group $F$ on the underlying set of $M$ and denote the generator map by $\iota:M\to F$. For $a,b\in M$ put
$$r_{a,b}=\iota(a)\iota(b)\iota(ab)^{-1}.$$
Take $N$ to be the intersection of normal subgroups of $F$ containing all $r_{a,b}$. Such subgroups exist since $F$ itself is one. An intersection of subgroups is a subgroup and an intersection of conjugation-closed subsets remains conjugation-closed, so $N$ is normal. By `prop.quotient-group-construction`, $G(M)=F/N$ is a group and the projection $\pi:F\to G(M)$ is a homomorphism with kernel $N$. Set $\eta_M=\pi\circ\iota$. By $r_{a,b}\in N$ obtain $\eta_M(a)\eta_M(b)=\eta_M(ab)$. Take $a=b=1$ and cancel a factor

> continued in proofs/imp.monoid-group-completion.en.4.md
