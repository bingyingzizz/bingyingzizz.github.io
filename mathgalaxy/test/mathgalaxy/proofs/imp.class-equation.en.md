# imp.class-equation · implication · reviewed translation

prop.action-partition + prop.centralizer-stabilizer + thm.orbit-stabilizer ⇒ thm.class-equation

Count by orbit sizes under conjugation

By the stabilizer criterion for conjugation, the stabilizer of $x$ is $C_G(x)$. Thus the orbit–stabilizer theorem gives the conjugacy class size $[G:C_G(x)]$. The divisibility assertion of the same theorem shows that this number divides $|G|$.

A conjugacy class contains just one element if and only if every $g\in G$ satisfies $gxg^{-1}=x$, that is, if and only if $x\in Z(G)$. By the orbit partition the singleton classes contribute $|Z(G)|$ elements in total. Choose one representative $x_i$ from each remaining class and sum the class sizes to obtain the class equation.

> continued in proofs/imp.class-equation.en.2.md
