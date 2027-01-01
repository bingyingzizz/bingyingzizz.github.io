# imp.injective-criterion · implication · reviewed translation

**(2) $\implies$ (1).** Given $\iota : A \rightarrowtail B$ and $f : A \to I$, by `def.kernel-cokernel` take the cokernel $P = \operatorname{coker}\bigl((\iota, -f) : A \to B \oplus I\bigr)$, which is the pushout of $\iota$ and $f$. Then $I \to P$ is monic: if $t : T \to I$ becomes zero in $P$, then $(0, t)$ factors through $(\iota, -f)$ (the latter is monic, hence the kernel of its own cokernel), written $(0, t) = (\iota s, -f s)$; $\iota s = 0$ gives $s = 0$, and $t = 0$. Take a retraction $r : P \to I$ and put $g = r \circ (B \to P)$. Since $(\iota,-f)$ is zero in $P$, $A\xrightarrow{\iota}B\to P$ equals $A\xrightarrow{f}I\to P$, so $g \iota = r \circ (I \to P) \circ f = f$.

> continued in proofs/imp.injective-criterion.en.6.md
