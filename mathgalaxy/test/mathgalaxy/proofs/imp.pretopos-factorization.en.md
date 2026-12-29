# imp.pretopos-factorization · implication · draft translation

def.pretopos + def.effective-equivalence + def.image + lem.kernel-pair-quotient-mono + prop.regular-epi-kernel-pair ⇒ prop.pretopos-factorization

Quotienting by the kernel pair and comparing factorizations via that pair

Let $f : X \to Y$. Its kernel pair $R := X \times_{Y} X$ is an equivalence relation on $X$. By pretopos axiom 3, equivalence relations are **effective**, so form the quotient

$$\overline{X} := X/R = \operatorname{coeq}(R \rightrightarrows X),\qquad \pi : X\twoheadrightarrow\overline{X}$$

The projections agree under $f$, hence $f$ factors through the quotient:

$$f : X \twoheadrightarrow \overline{X} \xrightarrow{\ l\ } Y,\qquad f=l\circ\pi .$$

> continued in proofs/imp.pretopos-factorization.en.2.md
