# imp.completeness-compactness · implication · reviewed translation

Suppose $\Gamma\models\varphi$. By completeness there is a derivation from $\Gamma$ to $\varphi$. It has finitely many lines, hence the premises on which the last line depends form a finite subset $\Gamma_0\subseteq\Gamma$. The original derivation may also have lines unused by the last line, whose cited premises need not belong to $\Gamma_0$. Delete those lines, retaining only lines reached by tracing back along the rules from the final line, to obtain a derivation citing only premises from $\Gamma_0$. Hence $\Gamma_0\vdash\varphi$ and by soundness $\Gamma_0\models\varphi$.

> continued in proofs/imp.completeness-compactness.en.3.md
