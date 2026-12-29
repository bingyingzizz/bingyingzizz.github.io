# imp.finite-p-group-solvable · implication · draft translation

thm.lagrange + cor.p-group-center + thm.solvable-quotients + def.solvable-group + def.centralizer + thm.induction ⇒ cor.finite-p-group-solvable

Induct on the quotient by the center and use closure of solvable groups under extensions

Induct on $|G|$. The trivial group is solvable. Suppose $G\ne\{e\}$; its center $Z$ is then nontrivial. Since $Z$ is abelian, it is solvable. By Lagrange's theorem, $|G/Z|=|G|/|Z|$ is still a power of $p$ and strictly less than $|G|$. Thus $G/Z$ is solvable by induction. Closure of solvability under extensions gives solvability of $G$. ∎

[Chinese original](./imp.finite-p-group-solvable.md)
