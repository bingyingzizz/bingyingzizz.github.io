# imp.completeness-compactness · implication · reviewed translation

If $\Gamma$ is unsatisfiable it semantically entails the always false sentence $\neg\forall x\,(x=x)$, so some finite subset also entails that sentence and is unsatisfiable. Taking the contrapositive gives the satisfiability version.

Conversely the satisfiability version implies the semantic-consequence version. If $\Gamma\models\varphi$ then $\Gamma\cup\{\neg\varphi\}$ is unsatisfiable. Take an unsatisfiable finite subset, remove any occurrence of $\neg\varphi$, and call the remaining part $\Gamma_0$. Every structure and assignment satisfying all of $\Gamma_0$ cannot satisfy $\neg\varphi$, hence $\Gamma_0\models\varphi$. Both forms are equivalent. ∎

[Chinese original](./imp.completeness-compactness.md)
