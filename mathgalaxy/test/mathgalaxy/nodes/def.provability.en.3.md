# provability　`def.provability`
English entry · root `../`
[in graph](../#n=def.provability)　·　[Chinese page (authoritative)](./def.provability.md)

**Logical axioms** consist of all substitution instances of propositional tautologies and the quantifier and equality axioms below. A substitution instance of a propositional tautology is a formula obtained by consistently replacing propositional variables by first-order formulas.
- $\forall x\,\psi\to\psi[t/x]$.
- $\forall x(\psi\to\theta)\to(\psi\to\forall x\,\theta)$, where $x$ does not occur freely in $\psi$.
- $t=t$ and $s=t\to(\psi[s/x]\to\psi[t/x])$.

Each derivation line records the premises it depends on. Logical axioms depend on none; quoting $\gamma\in\Gamma$ depends only on $\gamma$. Other lines are obtained by two rules.

> continued in nodes/def.provability.en.4.md
