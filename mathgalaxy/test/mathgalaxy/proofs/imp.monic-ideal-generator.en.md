# imp.monic-ideal-generator · implication · reviewed translation

thm.division-algorithm + prop.polynomial-ring-domain + def.ideal ⇒ prop.monic-ideal-generator

Division with remainder by a monic polynomial of least degree

In $I$ choose a nonzero polynomial of least degree. Multiplying it by the inverse of its leading coefficient gives a monic polynomial $m$ still in $I$. For any $f\in I$, use division with remainder to write $f=qm+r$ with remainder zero or of degree less than $\deg m$. Since $I$ is an ideal, $r=f-qm\in I$, and minimality of the degree forces $r=0$. Hence $I=(m)$.

> continued in proofs/imp.monic-ideal-generator.en.2.md
