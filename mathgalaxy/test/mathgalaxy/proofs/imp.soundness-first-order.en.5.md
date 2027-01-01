# imp.soundness-first-order · implication · draft translation

Suppose a line $\forall x\,\psi$ is obtained from $\psi$ by generalization, and suppose $s$ makes all the premises it depends on hold. Take any $a\in A$. The variable $x$ does not occur free in these premises, so, since coincidence of assignments on free variables preserves truth values, they still hold under $s[x\mapsto a]$. The induction hypothesis shows that $\psi$ is true under $s[x\mapsto a]$. As $a$ is arbitrary, $\forall x\,\psi$ is true under $s$.

> continued in proofs/imp.soundness-first-order.en.6.md
