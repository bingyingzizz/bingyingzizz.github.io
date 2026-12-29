# imp.adjunction-universal-arrows · implication · draft translation

**Part 2.** For $x:X\to X'$, the naturality of $\eta$ requires
$$G(F(x))\,\eta_X=\eta_{X'}\,x.$$
Apply the universal property of $(L_X,\eta_X)$ to the right-hand side to see that there exists a unique $F(x):L_X\to L_{X'}$ satisfying this equality. Thus there is at most one $F$. The resulting $F$ is a functor: $1_{L_X}$ satisfies the equation for $x=1_X$. For $x':X'\to X''$ we have
$$G\bigl(F(x')F(x)\bigr)\eta_X=G(F(x'))\,\eta_{X'}\,x=\eta_{X''}\,x'x,$$
Uniqueness gives $F(x')F(x)=F(x'x)$.

> continued in proofs/imp.adjunction-universal-arrows.en.3.md
