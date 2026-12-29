# imp.henkin-completeness · implication · draft translation

For $\forall x\,\psi$, let $\psi'$ denote the result of replacing the free variables $y$ other than $x$ in $\psi$ by $\tau(y)$, so $(\forall x\,\psi)^\tau=\forall x\,\psi'$. Every element of $M$ is the class of a closed term $r$. After updating the value of $\tau$ at $x$ to $r$ the substitution result is $\psi'[r/x]$. By induction $\mathfrak M\models\forall x\,\psi[[\tau]]$ iff every closed term $r$ satisfies $\psi'[r/x]\in T$.

> continued in proofs/imp.henkin-completeness.en.14.md
