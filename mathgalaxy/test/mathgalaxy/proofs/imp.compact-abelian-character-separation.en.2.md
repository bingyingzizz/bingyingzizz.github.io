# imp.compact-abelian-character-separation · implication · draft translation

If $x\notin H$, then $x+H$ is a nonzero element of the discrete group $K/H$. By `prop.character-cogenerator`, there is a homomorphism into $\mathbb Q/\mathbb Z$ nonzero on this element. Composing it with $t+\mathbb Z\mapsto e^{2\pi it}$ and pulling back along the quotient map gives a continuous character.

If $0\ne x\in H$, choose an open identity neighborhood missing $x$, and take such an $N$ inside it. The quotient $H/N$ is a compact connected abelian Lie group and by `lem.connected-abelian-lie-coordinates` a finite-dimensional torus. Since $x+N$ is nonzero, at least one circle coordinate differs from $1$. Pulling back that coordinate gives a continuous character on $H$.

> continued in proofs/imp.compact-abelian-character-separation.en.3.md
