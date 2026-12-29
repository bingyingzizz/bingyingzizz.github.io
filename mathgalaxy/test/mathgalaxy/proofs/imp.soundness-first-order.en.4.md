# imp.soundness-first-order · implication · draft translation

Suppose line $\forall x\,\psi$ is obtained from $\psi$ by generalization, and $s$ satisfies all dependencies. Take arbitrary $a\in A$. Variable $x$ does not occur freely in those premises; by coincidence of assignments on free variables they still hold under $s[x\mapsto a]$. By induction $\psi$ is true under $s[x\mapsto a]$. Since $a$ is arbitrary, $\forall x\,\psi$ is true under $s$.

Apply the conclusion to the last line to obtain $\Gamma\models\varphi$. If $\Gamma$ is satisfiable, take a satisfying structure and assignment. Were $\Gamma$ to derive both $\chi$ and $\neg\chi$, both would be true in the same structure and assignment, a contradiction. ∎

[Chinese original](./imp.soundness-first-order.md)
