# imp.deduction-theorem · implication · draft translation

def.provability ⇒ thm.deduction-theorem

Rewrite each derivation line as an implication with hypothesis $\sigma$

**Right to left.** If $\Gamma\vdash\sigma\to\theta$, cite the premise $\sigma$ after the derivation and apply modus ponens to obtain $\theta$.

**Left to right.** Take a derivation from $\Gamma\cup\{\sigma\}$ to $\theta$. Induct on the number of lines to prove that if a line is $\psi$ with dependency set $D$, then there is a derivation of $\sigma\to\psi$ with all final dependencies in $D\setminus\{\sigma\}$.

> continued in proofs/imp.deduction-theorem.en.2.md
