# imp.semantic-substitution · implication · draft translation

For $\forall y\,\psi$ first suppose $x$ does not occur freely there. The left side makes no substitution and the right gives the same truth by coincidence of assignments on free variables. Now suppose $x$ occurs freely there. Then $y\ne x$, and free substitution ensures $y$ does not occur in $t$ and $t$ is free for $x$ in $\psi$. For arbitrary $a\in A$, the value of $t$ under $s[y\mapsto a]$ remains $b$, and
$$s[y\mapsto a][x\mapsto b]=s[x\mapsto b][y\mapsto a].$$
Apply induction to assignment $s[y\mapsto a]$ to see that $\psi[t/x]$ is true under $s[y\mapsto a]$ if and only if $\psi$ is true under $s[x\mapsto b][y\mapsto a]$. Quantify over all $a$ to conclude.

> continued in proofs/imp.semantic-substitution.en.4.md
