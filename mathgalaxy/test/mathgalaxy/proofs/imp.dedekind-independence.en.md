# imp.dedekind-independence · implication · draft translation

def.group-hom + def.linear-independence ⇒ lem.dedekind-independence

Translating a shortest relation and eliminating one term

Suppose there is a nontrivial relation. Choose one with as few nonzero coefficients as possible and discard its zero terms. Write it as $\sum_{i=1}^s c_i\chi_i(y)=0$ for every $y\in G$. Evaluation at the identity gives $\sum_i c_i=0$, so $s\ge2$.

Since $\chi_1\ne\chi_s$, choose $x$ such that $\chi_1(x)\ne\chi_s(x)$. Replace $y$ in the relation by $xy$ and subtract $\chi_s(x)$ times the original relation. Multiplicativity of the group homomorphisms gives

$$\sum_{i=1}^{s-1}c_i\bigl(\chi_i(x)-\chi_s(x)\bigr)\chi_i(y)=0.$$

> continued in proofs/imp.dedekind-independence.en.2.md
